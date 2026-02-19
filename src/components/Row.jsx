import React, { useState, useEffect, useRef } from 'react';
import MovieCard from './MovieCard';

const Row = ({ title, movies, showFilters = false, showGenres = false }) => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [activeFilter, setActiveFilter] = useState('Popular');
  const [activeGenre, setActiveGenre] = useState('Action');
  const rowRef = useRef(null);
  const scrollIntervalRef = useRef(null);

  const filters = ['Popular', 'Premieres', 'Recently Added'];
  const genres = ['Action', 'Adventure', 'Animation', 'Biography', 'Crime', 'Comedy', 'Documentary', 'Drama'];

  useEffect(() => {
    // Auto-scroll functionality
    scrollIntervalRef.current = setInterval(() => {
      if (rowRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 1) {
          // Reset to beginning when reaching end
          rowRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // Scroll right
          rowRef.current.scrollBy({ left: 2, behavior: 'smooth' });
        }
      }
    }, 50);

    return () => {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
      }
    };
  }, []);

  const scrollLeft = () => {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <div className="row">
      <div className="row-header">
        <h2 className="row-title">{title}</h2>
        {showFilters && (
          <div className="row-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-button ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        )}
      </div>
      
      {showGenres && (
        <div className="row-genres">
          {genres.map((genre) => (
            <button
              key={genre}
              className={`genre-button ${activeGenre === genre ? 'active' : ''}`}
              onClick={() => setActiveGenre(genre)}
            >
              {genre}
            </button>
          ))}
        </div>
      )}
      
      <div className="row-container">
        <button className="scroll-button scroll-left" onClick={scrollLeft}>
          ‹
        </button>
        <div className="row-movies" ref={rowRef}>
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
        <button className="scroll-button scroll-right" onClick={scrollRight}>
          ›
        </button>
      </div>
    </div>
  );
};

export default Row;
