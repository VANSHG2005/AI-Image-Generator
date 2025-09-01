import React, { useState } from 'react';

// Example prompts from original script
const examplePrompts = [
  "A magic forest with glowing plants and fairy homes among giant mushrooms",
  "An old steampunk airship floating through golden clouds at sunset",
  "A future Mars colony with glass domes and gardens against red mountains",
  "A dragon sleeping on gold coins in a crystal cave",
  "An underwater kingdom with merpeople and glowing coral buildings",
];

const ImageGeneratorForm = ({ onGenerate, isGenerating }) => {
  const [prompt, setPrompt] = useState('');
  const [model, setModel] = useState('');
  const [count, setCount] = useState('');
  const [ratio, setRatio] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSurpriseMe = () => {
    const randomPrompt = examplePrompts[Math.floor(Math.random() * examplePrompts.length)];
    setIsTyping(true);
    setPrompt('');
    let i = 0;

    const typingInterval = setInterval(() => {
      if (i < randomPrompt.length) {
        setPrompt((prev) => prev + randomPrompt.charAt(i));
        i++;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 20); // Typing speed
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prompt || !model || !count || !ratio) {
        alert("Please fill in all fields.");
        return;
    }
    onGenerate({ prompt, model, count: parseInt(count), ratio });
  };

  return (
    <form action="#" className="prompt-form" onSubmit={handleSubmit}>
      <div className="prompt-container">
        <textarea
          className="prompt-input"
          placeholder="Describe your imagination in detail..."
          required
          autoFocus
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        ></textarea>
        <button type="button" className="prompt-btn" onClick={handleSurpriseMe} disabled={isTyping}>
          <i className="fa-solid fa-dice"></i>
        </button>
      </div>

      <div className="prompt-actions">
        <div className="select-wrapper">
          <select className="custom-select" value={model} onChange={(e) => setModel(e.target.value)} required>
            <option value="" disabled>Select Model</option>
            <option value="black-forest-labs/FLUX.1-dev">FLUX.1-dev</option>
            <option value="black-forest-labs/FLUX.1-schnell">FLUX.1-schnell</option>
            <option value="stabilityai/stable-diffusion-xl-base-1.0">Stable Diffusion XL</option>
            <option value="runwayml/stable-diffusion-v1-5">Stable Diffusion v1.5</option>
            <option value="prompthero/openjourney">Openjourney</option>
          </select>
        </div>
        <div className="select-wrapper">
          <select className="custom-select" value={count} onChange={(e) => setCount(e.target.value)} required>
            <option value="" disabled>Image Count</option>
            <option value="1">1 Image</option>
            <option value="2">2 Images</option>
            <option value="3">3 Images</option>
            <option value="4">4 Images</option>
          </select>
        </div>
        <div className="select-wrapper">
          <select className="custom-select" value={ratio} onChange={(e) => setRatio(e.target.value)} required>
            <option value="" disabled>Aspect Ratio</option>
            <option value="1/1">Square (1:1)</option>
            <option value="16/9">Landscape (16:9)</option>
            <option value="9/16">Portrait (9:16)</option>
          </select>
        </div>
        <button type="submit" className="generate-btn" disabled={isGenerating}>
          <i className="fa-solid fa-wand-sparkles"></i>
          {isGenerating ? 'Generating...' : 'Generate'}
        </button>
      </div>
    </form>
  );
};

export default ImageGeneratorForm;