import React from 'react';
import ImageCard from './ImageCard';

const GalleryGrid = ({ images }) => {
  if (images.length === 0) {
    return null; // Don't render anything if there are no images
  }

  return (
    <div className="gallery-grid">
      {images.map((image) => (
        <ImageCard key={image.id} image={image} />
      ))}
    </div>
  );
};

export default GalleryGrid;