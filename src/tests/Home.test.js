import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';

// Mock the movie data
jest.mock('../data/posts.json', () => [
  { id: 1, userId: 1, title: 'Action Movie', body: 'An action packed movie description' },
  { id: 2, userId: 2, title: 'Drama Movie', body: 'A dramatic movie description' },
  { id: 3, userId: 3, title: 'Comedy Movie', body: 'A funny movie description' }
]);

// Mock localStorage for authentication
const localStorageMock = {
  getItem: jest.fn(() => JSON.stringify({ email: 'test@example.com' })),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock;

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('Home Component', () => {
  test('shows loading spinner initially', () => {
    renderWithRouter(<Home />);
    
    expect(screen.getByText('Loading movies...')).toBeInTheDocument();
    expect(document.querySelector('.loading-spinner')).toBeInTheDocument();
  });

  test('displays movies after loading', async () => {
    renderWithRouter(<Home />);
    
    await waitFor(() => {
      expect(screen.getByText('Trending Now')).toBeInTheDocument();
      expect(screen.getByText('Popular')).toBeInTheDocument();
      expect(screen.getByText('Action')).toBeInTheDocument();
      expect(screen.getByText('Drama')).toBeInTheDocument();
      expect(screen.getByText('Comedy')).toBeInTheDocument();
    });
  });

  test('displays error message when data fails to load', async () => {
    // Mock the import to throw an error
    jest.doMock('../data/posts.json', () => {
      throw new Error('Failed to load data');
    });

    renderWithRouter(<Home />);
    
    await waitFor(() => {
      expect(screen.getByText('Failed to load movies')).toBeInTheDocument();
    });
  });

  test('renders navbar component', async () => {
    renderWithRouter(<Home />);
    
    await waitFor(() => {
      expect(screen.getByText('NETFLIX')).toBeInTheDocument();
      expect(screen.getByText('Logout')).toBeInTheDocument();
    });
  });

  test('renders banner with first movie', async () => {
    renderWithRouter(<Home />);
    
    await waitFor(() => {
      expect(screen.getByText('Action Movie')).toBeInTheDocument();
    });
  });

  test('movies are rendered on screen', async () => {
    renderWithRouter(<Home />);
    
    await waitFor(() => {
      const movieCards = document.querySelectorAll('.movie-card');
      expect(movieCards.length).toBeGreaterThan(0);
    });
  });
});
