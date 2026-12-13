import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ToolPage from './pages/ToolPage';
import CategoryPage from './pages/CategoryPage';
import ToolsListingPage from './pages/ToolsListingPage';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tools" element={<ToolsListingPage />} />
          <Route path="/tools/:category" element={<CategoryPage />} />
          <Route path="/tools/:category/:tool" element={<ToolPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;