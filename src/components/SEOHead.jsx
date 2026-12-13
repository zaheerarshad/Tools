import React, { useEffect } from 'react';
import { TOOLS_CONFIG } from '../data/tools';

const SEOHead = ({ title, description, keywords, url, image }) => {
  useEffect(() => {
    // Dynamically set title for SEO
    if (title) {
      document.title = `${title} | ${TOOLS_CONFIG.siteName}`;
    }
  }, [title]);

  // Note: Meta tags are set in index.html and dynamically updated if needed
  return null;
};

export default SEOHead;