import React from 'react';

const MovieCard = ({ movie }) => {
  const imageUrl = `https://picsum.photos/300/450?random=${movie.id}`;

  return (
    <div className="movie-card">
      <img
        src={imageUrl}
        alt={movie.title}
        className="movie-image"
      />
      <div className="movie-overlay">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-description">{movie.body.substring(0, 100)}...</p>
      </div>
    </div>
  );
};

export default MovieCard;
