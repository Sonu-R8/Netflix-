import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import Row from '../components/Row';
import moviesData from '../data/posts.json';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate loading data
    const loadMovies = async () => {
      try {
        setLoading(true);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setMovies(moviesData);
        setLoading(false);
      } catch (err) {
        setError('Failed to load movies');
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading movies...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  // Categorize movies by userId and create featured content
  const featuredMovie = movies[0]; // DARK as featured
  const trendingNow = movies.slice(0, 8);
  const popular = movies.slice(5, 13);
  const action = movies.filter(movie => movie.userId === 1);
  const drama = movies.filter(movie => movie.userId === 2);
  const comedy = movies.filter(movie => movie.userId === 3);
  const documentaries = movies.filter(movie => movie.userId === 4);
  const scifi = movies.filter(movie => movie.userId === 5);

  return (
    <div className="home">
      <Navbar />
      <Banner movie={featuredMovie} />
      <div className="movie-rows">
        <Row 
          title="Trends Now" 
          movies={trendingNow} 
          showFilters={true}
          showGenres={true}
        />
        <Row title="Popular on Netflix" movies={popular} />
        <Row title="Action & Adventure" movies={action} />
        <Row title="Drama" movies={drama} />
        <Row title="Comedy" movies={comedy} />
        <Row title="Documentaries" movies={documentaries} />
        <Row title="Sci-Fi & Fantasy" movies={scifi} />
      </div>
    </div>
  );
};

export default Home;
