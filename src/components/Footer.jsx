import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Shield, Brain, Mail, Heart } from 'lucide-react';
import { TOOL_CATEGORIES, TOOLS_CONFIG } from '../data/tools';

const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <FileText className="h-5 w-5" />
              </div>
              <span className="font-bold text-xl text-foreground">
                100Tools
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              {TOOLS_CONFIG.siteDescription}
            </p>
          </div>

          <div>
            <h3 className="font-medium text-foreground mb-4">Tools Categories</h3>
            <ul className="space-y-2">
              {TOOL_CATEGORIES.map(category => (
                <li key={category.id}>
                  <Link
                    to={`/tools/${category.id}`}
                    className="text-sm text-foreground hover:text-primary transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-foreground mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="/privacy" className="text-sm text-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="text-sm text-foreground hover:text-primary transition-colors">Terms of Use</a></li>
              <li><a href="/about" className="text-sm text-foreground hover:text-primary transition-colors">About Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-foreground mb-4">Connect</h3>
            <div className="space-y-2">
              <a href={`mailto:${TOOLS_CONFIG.supportEmail}`} className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors">
                <Mail className="h-4 w-4" />
                support@100tools.com
              </a>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" />
                <span>100% Secure & Private</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Brain className="h-4 w-4" />
                <span>No Installation Required</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} 100 Tools. All rights reserved.
            <span className="flex items-center justify-center gap-1 mt-1">
              Made with <Heart className="h-4 w-4 text-red-500" /> for productivity
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;