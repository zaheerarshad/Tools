import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Shield, Brain, Globe, Clock, Search, Star, ArrowUpRight } from 'lucide-react';
import { TOOL_CATEGORIES, TOOLS_CONFIG } from '../data/tools';

const features = [
  { icon: Shield, title: '100% Secure', description: 'Your files are never stored on our servers' },
  { icon: Brain, title: 'No Installation', description: 'Use tools directly in your browser' },
  { icon: Clock, title: 'Fast Processing', description: 'Tools work in seconds, not minutes' },
  { icon: Globe, title: 'Cross Platform', description: 'Works on Windows, Mac, Linux, and mobile' }
];

const stats = [
  { value: '100+', label: 'Online Tools' },
  { value: '1M+', label: 'Files Processed' },
  { value: '50+', label: 'Countries Served' },
  { value: '99.9%', label: 'Uptime' }
];

const Header = () => (
  <section className="relative pt-24 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/20 overflow-hidden">
    <div className="container mx-auto px-4 text-center relative z-10">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          100 Free Online Tools
        </span>
      </h1>
      <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
        {TOOLS_CONFIG.siteDescription}
      </p>
      <Link
        to="/tools"
        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-medium hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        Browse All Tools
        <ArrowUpRight className="h-5 w-5" />
      </Link>
    </div>
  </section>
);

const StatsSection = () => (
  <section className="py-16 bg-background">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat) => (
          <div key={stat.label} className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CategoriesSection = () => (
  <section className="py-16">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-foreground mb-12">
        Popular Categories
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TOOL_CATEGORIES.map((category) => (
          <Link
            key={category.id}
            to={`/tools/${category.id}`}
            className="group bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all hover:shadow-lg"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                <category.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-muted-foreground mt-1">{category.description}</p>
                <div className="mt-4 text-sm text-primary font-medium">
                  {category.tools.length} tools available
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

const FeaturedToolsSection = () => {
  const featuredTools = [
    { id: 'compress-pdf', name: 'Compress PDF', category: 'PDF Tools', description: 'Reduce PDF file size significantly without losing quality' },
    { id: 'merge-pdf', name: 'Merge PDF', category: 'PDF Tools', description: 'Combine multiple PDF files into one document' },
    { id: 'word-to-pdf', name: 'Word to PDF', category: 'Word Tools', description: 'Convert Word documents to PDF format' },
    { id: 'compress-jpg', name: 'Compress JPG', category: 'Image Tools', description: 'Reduce JPG file size without quality loss' },
    { id: 'url-encoder', name: 'URL Encoder/Decoder', category: 'Utility Tools', description: 'Encode or decode URL strings' },
    { id: 'json-formatter', name: 'JSON Formatter', category: 'Text Tools', description: 'Format and validate JSON data' }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-foreground mb-12">
          Featured Tools
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTools.map((tool) => (
            <Link
              key={tool.id}
              to={`/tools/pdf/${tool.id}`}
              className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className="flex items-start gap-3 mb-3">
                <Star className="h-5 w-5 text-yellow-400 flex-shrink-0" />
                <h3 className="text-lg font-semibold text-foreground">{tool.name}</h3>
              </div>
              <p className="text-sm text-primary font-medium mb-2">{tool.category}</p>
              <p className="text-muted-foreground text-sm">{tool.description}</p>
              <div className="mt-4 flex items-center gap-2 text-primary text-sm font-medium">
                Try now
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const ToolsSection = () => (
  <section className="py-16">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-foreground mb-12">
        All Our Tools
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TOOL_CATEGORIES.flatMap(cat =>
          cat.tools.slice(0, 3).map(tool => (
            <Link
              key={tool.id}
              to={`/tools/${cat.id}/${tool.id}`}
              className="group flex items-center gap-3 p-4 rounded-lg border border-border hover:border-primary/50 transition-all"
            >
              <div className="p-2 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                  {tool.name}
                </h3>
                <p className="text-sm text-muted-foreground">{tool.shortName}</p>
              </div>
            </Link>
          ))
        )}
      </div>
      <div className="text-center mt-12">
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          View All 100 Tools
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section className="py-16 bg-gradient-to-r from-primary to-accent text-primary-foreground">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Need More Tools?
      </h2>
      <p className="text-xl mb-8 opacity-90">
        We're continuously adding new tools for your productivity
      </p>
      <button className="px-8 py-4 bg-white text-primary rounded-full text-lg font-medium hover:scale-105 transition-transform">
        Subscribe for Updates
      </button>
    </div>
  </section>
);

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <StatsSection />
      <CategoriesSection />
      <FeaturedToolsSection />
      <ToolsSection />
      <CTA />
    </div>
  );
};

export default HomePage;