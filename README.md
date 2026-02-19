# Netflix Clone

A Netflix-style landing page application built with React, Vite, and Tailwind CSS.

## Features

- **Authentication Flow**: Register → Login → Protected Home Page
- **Netflix-style UI**: Dark theme, red logo, movie cards with hover effects
- **Movie Categories**: Trending Now, Popular, Action, Drama, Comedy
- **Auto-scrolling Rows**: Horizontal movie rows with smooth scrolling
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Local Storage**: Mock authentication using localStorage
- **Error Handling**: Error boundaries and loading states
- **Test Coverage**: Comprehensive test suite using Jest and React Testing Library

## Tech Stack

- **React 18** with Vite
- **React Router DOM** for navigation
- **Tailwind CSS** for styling
- **Jest + React Testing Library** for testing
- **Local JSON** for movie data (no external API)

## Project Structure

```
src/
├── data/
│   └── posts.json              # Movie data
├── pages/
│   ├── Register.jsx            # Registration page
│   ├── Login.jsx               # Login page
│   ├── Home.jsx                # Main landing page
│   └── Auth.css                # Authentication styles
├── components/
│   ├── Navbar.jsx              # Navigation bar
│   ├── Banner.jsx              # Hero banner
│   ├── Row.jsx                 # Movie row component
│   ├── MovieCard.jsx           # Individual movie card
│   ├── ProtectedRoute.jsx      # Route protection
│   └── ErrorBoundary.jsx       # Error handling
├── tests/
│   ├── Auth.test.js            # Authentication tests
│   ├── Home.test.js            # Home page tests
│   ├── Data.test.js            # Data loading tests
│   └── setup.js                # Test setup
├── App.jsx                     # Main app component
├── main.jsx                    # App entry point
├── index.css                   # Global styles
└── App.css                     # App-specific styles
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd netflix-clone
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Run tests:
```bash
npm run test
```

## Usage

1. **Registration**: Visit the app and create a new account
2. **Login**: Sign in with your credentials
3. **Browse**: Explore movies in different categories
4. **Logout**: Sign out from the navigation bar

## Features Details

### Authentication
- Mock authentication using localStorage
- Password validation (minimum 6 characters)
- Email validation
- Protected routes

### Movie Display
- Hero banner featuring the first movie
- Horizontal scrolling rows
- Auto-scroll functionality
- Manual navigation with arrow buttons
- Hover effects on movie cards

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly controls

### Testing
- Unit tests for authentication flow
- Component testing for UI elements
- Data loading validation
- Error boundary testing

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run test suite
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## License

This project is for educational purposes only.
