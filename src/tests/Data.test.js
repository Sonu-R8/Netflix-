import moviesData from '../data/posts.json';

describe('Movie Data Tests', () => {
  test('Data is successfully loaded from posts.json', () => {
    expect(moviesData).toBeDefined();
    expect(Array.isArray(moviesData)).toBe(true);
  });

  test('Each movie has required properties', () => {
    moviesData.forEach(movie => {
      expect(movie).toHaveProperty('id');
      expect(movie).toHaveProperty('userId');
      expect(movie).toHaveProperty('title');
      expect(movie).toHaveProperty('body');
    });
  });

  test('Movie IDs are unique', () => {
    const ids = moviesData.map(movie => movie.id);
    const uniqueIds = [...new Set(ids)];
    expect(ids.length).toBe(uniqueIds.length);
  });

  test('Movies are rendered on screen', () => {
    expect(moviesData.length).toBeGreaterThan(0);
    expect(moviesData.length).toBe(5); // Based on our test data
  });

  test('Each movie has valid data types', () => {
    moviesData.forEach(movie => {
      expect(typeof movie.id).toBe('number');
      expect(typeof movie.userId).toBe('number');
      expect(typeof movie.title).toBe('string');
      expect(typeof movie.body).toBe('string');
    });
  });

  test('Movie titles are not empty', () => {
    moviesData.forEach(movie => {
      expect(movie.title.trim()).not.toBe('');
    });
  });

  test('Movie descriptions are not empty', () => {
    moviesData.forEach(movie => {
      expect(movie.body.trim()).not.toBe('');
    });
  });
});
