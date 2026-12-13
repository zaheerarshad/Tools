import React from 'react';
import { Link, ArrowUpRight } from 'lucide-react';

const ToolCard = ({ tool, category, featured }) => {
  return (
    <Link
      to={`/tools/${category}/${tool.id}`}
      className="group bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all hover:shadow-lg"
    >
      <div className="flex items-start gap-4">
        <div className="p-3 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
          {tool.icon && <tool.icon className="h-6 w-6 text-primary" />}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
            {tool.name}
          </h3>
          <p className="text-muted-foreground text-sm mb-3">{tool.description}</p>
          {featured && (
            <div className="text-xs text-primary font-medium">
              {tool.seo?.title}
            </div>
          )}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-primary text-sm font-medium">
        {featured ? 'Try Now' : 'Use Tool'}
        <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
};

export default ToolCard;