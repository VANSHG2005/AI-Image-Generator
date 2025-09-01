import React from 'react';

const ImageCard = ({ image }) => {
  const { status, src, aspectRatio, error } = image;

  return (
    <div
      className={`img-card ${status}`}
      style={{ aspectRatio: aspectRatio.replace('/', ' / ') }}
    >
      {status === 'loading' && (
        <div className="status-container">
          <div className="spinner"></div>
          <p className="status-text">Generating...</p>
        </div>
      )}
      {status === 'error' && (
        <div className="status-container">
          <i className="fa-solid fa-triangle-exclamation"></i>
          <p className="status-text">{error}</p>
        </div>
      )}
      {status === 'success' && (
        <>
          <img className="result-img" src={src} alt="Generated AI" />
          <div className="img-overlay">
            <a href={src} className="img-download-btn" title="Download Image" download={`ai-image-${Date.now()}.png`}>
              <i className="fa-solid fa-download"></i>
            </a>
          </div>
        </>
      )}
    </div>
  );
};

export default ImageCard;