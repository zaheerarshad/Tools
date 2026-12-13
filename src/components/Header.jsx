import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Search, FileText, BarChart3 } from 'lucide-react';
import { TOOL_CATEGORIES } from '../data/tools';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/tools/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <FileText className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl text-foreground">
              100Tools
            </span>
          </Link>
          <span className="text-sm text-muted-foreground hidden md:inline">
            Free Online Utilities
          </span>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          <NavLink to="/" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Home
          </NavLink>
          <NavLink to="/tools" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            All Tools
          </NavLink>
          <Link to="/tools/pdf" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            PDF
          </Link>
          <Link to="/tools/image" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Images
          </Link>
          <Link to="/tools/convert" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Convert
          </Link>
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary"
          >
            <Search className="h-4 w-4" />
            Search
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setSearchOpen(true)}
            className="hidden md:flex items-center justify-center h-10 w-10 rounded-full text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            aria-label="Search tools"
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex items-center justify-center h-10 w-10 rounded-full text-foreground hover:bg-accent transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="absolute inset-x-0 top-16 bg-background border-b border-border p-4 shadow-lg">
          <form onSubmit={handleSearch} className="container mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search tools, categories..."
                className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-primary font-medium"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      )}

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container mx-auto px-4 py-4 space-y-2">
            <NavLink
              to="/"
              className="block py-2 text-sm font-medium text-foreground hover:text-primary"
              onClick={() => setMobileOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/tools"
              className="block py-2 text-sm font-medium text-foreground hover:text-primary"
              onClick={() => setMobileOpen(false)}
            >
              All Tools
            </NavLink>
            <div className="grid grid-cols-3 gap-2 py-2">
              {TOOL_CATEGORIES.slice(0, 6).map(category => (
                <Link
                  key={category.id}
                  to={`/tools/${category.id}`}
                  className="text-xs text-center py-2 px-1 rounded hover:bg-accent"
                  onClick={() => setMobileOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;