import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { FileText, Image, Package, RefreshCw, Type, Settings, ArrowUpRight, Search } from 'lucide-react';
import { TOOL_CATEGORIES, TOOLS_CONFIG } from '../data/tools';

const categoryIcons = {
  pdf: FileText,
  word: FileText,
  image: Image,
  compress: Package,
  convert: RefreshCw,
  text: Type,
  utility: Settings
};

const ToolsListingPage = () => {
  const { category } = useParams();
  const categoryData = TOOL_CATEGORIES.find(cat => cat.id === category);

  if (!categoryData) {
    return (
      <div className="min-h-screen">
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-3xl font-bold text-foreground mb-4">Category Not Found</h1>
          <Link to="/tools" className="text-primary hover:underline">
            View all tools
          </Link>
        </div>
      </div>
    );
  }

  const IconComponent = categoryIcons[categoryData.id] || FileText;

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-primary/10 via-background to-secondary/20 py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Link to="/tools" className="text-primary hover:underline flex items-center gap-1">
              ← All Categories
            </Link>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">{categoryData.name}</h1>
          <p className="text-lg text-muted-foreground mb-6">{categoryData.description}</p>
          <div className="text-sm text-primary font-medium">
            {categoryData.tools.length} tools available
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryData.tools.map((tool) => (
              <Link
                key={tool.id}
                to={`/tools/${category}/${tool.id}`}
                className="group bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all hover:shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                      {tool.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3">{tool.description}</p>
                    <div className="text-xs text-primary font-medium">
                      {tool.seo?.title}
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-primary text-sm font-medium">
                  Use Tool
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ToolsListingPage;