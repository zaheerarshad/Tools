// Main entry point for the 100 Tools website
// This file bootstraps the React application

const { createElement } = React;
const { createRoot } = ReactDOM;
const { BrowserRouter, Routes, Route, Link, useParams, useNavigate } = ReactRouterDOM;

// Import the App component
import('./App.jsx').then(module => {
  const App = module.default;

  createRoot(document.getElementById('root')).render(
    createElement(
      React.StrictMode,
      null,
      createElement(BrowserRouter, null, createElement(App, null))
    )
  );
});