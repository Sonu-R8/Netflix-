import React from 'react';

const Banner = ({ movie }) => {
  if (!movie) return null;

  const backgroundImage = `https://picsum.photos/1920/1080?random=${movie.id}`;

  return (
    <div className="banner">
      <div className="banner-background">
        <img src={backgroundImage} alt={movie.title} />
        <div className="banner-overlay"></div>
      </div>
      <div className="banner-content">
        <div className="banner-info">
          <div className="banner-meta">
            <span className="banner-duration">{movie.duration}</span>
            <span className="banner-rating">{movie.rating}</span>
            {movie.season && (
              <span className="banner-season">
                {movie.season} - {movie.episode} {movie.episodeTitle}
              </span>
            )}
          </div>
          <h1 className="banner-title">{movie.title}</h1>
          <p className="banner-description">{movie.body}</p>
          <div className="banner-details">
            {movie.starring && (
              <p className="banner-starring">
                <strong>Starring:</strong> {movie.starring}
              </p>
            )}
            {movie.creator && (
              <p className="banner-creator">
                <strong>Creator:</strong> {movie.creator}
              </p>
            )}
          </div>
          <div className="banner-buttons">
            <button className="banner-button banner-button-play">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
              WATCH
            </button>
            <button className="banner-button banner-button-add">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
              ADD LIST
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
