import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ImageGeneratorForm from './components/ImageGeneratorForm';
import GalleryGrid from './components/GalleryGrid';

const API_KEY = import.meta.env.VITE_API_KEY;

const App = () => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return savedTheme === "dark" || (!savedTheme && systemPrefersDark) ? "dark" : "light";
  });

  const [images, setImages] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    document.body.className = theme === 'dark' ? 'dark-theme' : '';
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark');
  };

  const getImageDimensions = (aspectRatio, baseSize = 512) => {
    const [width, height] = aspectRatio.split("/").map(Number);
    const scaleFactor = baseSize / Math.sqrt(width * height);
    let calculatedWidth = Math.round(width * scaleFactor);
    let calculatedHeight = Math.round(height * scaleFactor);
    calculatedWidth = Math.floor(calculatedWidth / 16) * 16;
    calculatedHeight = Math.floor(calculatedHeight / 16) * 16;
    return { width: calculatedWidth, height: calculatedHeight };
  };

  const handleGenerate = async (formData) => {
    const { prompt, model, count, ratio } = formData;
    setIsGenerating(true);

    // Create initial loading states for each image
    const initialImages = Array.from({ length: count }, (_, i) => ({
      id: i,
      status: 'loading',
      src: null,
      error: null,
      aspectRatio: ratio,
    }));
    setImages(initialImages);

    const { width, height } = getImageDimensions(ratio);
    const MODEL_URL = `https://api-inference.huggingface.co/models/${model}`;

    const imagePromises = Array.from({ length: count }, (_, i) => 
      fetch(MODEL_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
          "x-use-cache": "false",
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: { width, height },
        }),
      })
      .then(async (response) => {
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to generate image.');
        }
        return response.blob();
      })
      .then(blob => {
        const imageUrl = URL.createObjectURL(blob);
        setImages(prev => prev.map(img => img.id === i ? { ...img, status: 'success', src: imageUrl } : img));
      })
      .catch(error => {
        console.error(`Error generating image ${i}:`, error);
        setImages(prev => prev.map(img => img.id === i ? { ...img, status: 'error', error: 'Generation failed!' } : img));
      })
    );
    
    await Promise.allSettled(imagePromises);
    setIsGenerating(false);
  };

  return (
    <div className="container">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="main-content">
        <ImageGeneratorForm onGenerate={handleGenerate} isGenerating={isGenerating} />
        <GalleryGrid images={images} />
      </main>
    </div>
  );
};

export default App;