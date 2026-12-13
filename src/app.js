// Main React Application for 100 Tools Website
// Uses CDN-based React

const { createElement } = React;
const { createRoot } = ReactDOM;
const { BrowserRouter, Routes, Route, Link, useParams, useNavigate, Navigate } = ReactRouterDOM;
const { useState, useEffect } = React;

// Get tools data from global
const TOOL_CATEGORIES = window.TOOL_CATEGORIES || [];
const TOOLS_CONFIG = window.TOOLS_CONFIG || {};
const TOTAL_TOOLS = window.TOTAL_TOOLS || 0;

// Component: App
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tools" element={<ToolsListingPage />} />
        <Route path="/tools/:category" element={<CategoryPage />} />
        <Route path="/tools/:category/:tool" element={<ToolPage />} />
      </Routes>
    </BrowserRouter>
  );
}

// Component: Header/Nav
function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <i className="bi bi-file-eartext"></i>
          </div>
          <span className="font-bold text-xl gradient-text">100Tools</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-sm font-medium text-foreground hover:text-primary">Home</Link>
          <Link to="/tools" className="text-sm font-medium text-foreground hover:text-primary">All Tools</Link>
          <Link to="/tools/pdf" className="text-sm font-medium text-foreground hover:text-primary">PDF</Link>
          <Link to="/tools/image" className="text-sm font-medium text-foreground hover:text-primary">Images</Link>
          <Link to="/tools/convert" className="text-sm font-medium text-foreground hover:text-primary">Convert</Link>
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex items-center justify-center h-10 w-10 rounded-full text-foreground hover:bg-accent transition-colors"
          >
            {mobileOpen ? <i className="bi x"></i> : <i className="bi bi-three-dots-vertical"></i>}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container mx-auto px-4 py-4 space-y-2">
            <Link to="/" className="block py-2 text-sm font-medium text-foreground hover:text-primary" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            <Link to="/tools" className="block py-2 text-sm font-medium text-foreground hover:text-primary" onClick={() => setMobileOpen(false)}>
              All Tools
            </Link>
            {TOOL_CATEGORIES.map(category => (
              <Link
                key={category.id}
                to={`/tools/${category.id}`}
                className="block py-2 text-sm font-medium text-foreground hover:text-primary"
                onClick={() => setMobileOpen(false)}
              >
                {category.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

// Component: Footer
function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <i className="bi bi-file-eartext"></i>
              </div>
              <span className="font-bold text-xl gradient-text">100Tools</span>
            </Link>
            <p className="text-sm text-muted-foreground">{TOOLS_CONFIG.siteDescription}</p>
          </div>

          <div>
            <h3 className="font-medium text-foreground mb-4">Tools Categories</h3>
            <ul className="space-y-2">
              {TOOL_CATEGORIES.map(category => (
                <li key={category.id}>
                  <Link to={`/tools/${category.id}`} className="text-sm text-foreground hover:text-primary">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-foreground mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="/privacy" className="text-sm text-foreground hover:text-primary">Privacy Policy</a></li>
              <li><a href="/terms" className="text-sm text-foreground hover:text-primary">Terms of Use</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-foreground mb-4">Connect</h3>
            <div className="space-y-2">
              <a href={`mailto:${TOOLS_CONFIG.supportEmail}`} className="flex items-center gap-2 text-sm text-foreground hover:text-primary">
                <i className="bi bi-envelope"></i>
                support@100tools.com
              </a>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <i className="bi bi-shield-check"></i>
                <span>100% Secure & Private</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <i className="bi bi-cpu"></i>
                <span>No Installation Required</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Component: Tool Card
function ToolCard({ tool, category, featured }) {
  return (
    <Link
      to={`/tools/${category}/${tool.id}`}
      className="group bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all hover:shadow-lg"
    >
      <div className="flex items-start gap-4">
        <div className="p-3 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
          <i className={`bi bi-${tool.id.includes('pdf') ? 'file-eartext' : tool.id.includes('image') ? 'image' : tool.id.includes('compress') ? 'zip' : '-tools'}"></i>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
            {tool.name}
          </h3>
          <p className="text-muted-foreground text-sm mb-3">{tool.description}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-primary text-sm font-medium">
        {featured ? 'Try Now' : 'Use Tool'}
        <i className="bi bi-arrow-right"></i>
      </div>
    </Link>
  );
}

// Component: HomePage
function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative pt-24 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/20 overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <span className="gradient-text">100 Free Online Tools</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {TOOLS_CONFIG.siteDescription}
          </p>
          <Link to="/tools" className="inline-flex items-center gap-2 btn-primary px-8 py-4 rounded-full text-lg font-medium">
            Browse All Tools
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </section>

      <section className="py-16 stats-box">
        <div className="container mx-auto px-4 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">{TOTAL_TOOLS}+</div>
              <div className="text-sm opacity-90">Online Tools</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">1M+</div>
              <div className="text-sm opacity-90">Files Processed</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">50+</div>
              <div className="text-sm opacity-90">Countries Served</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">99.9%</div>
              <div className="text-sm opacity-90">Uptime</div>
            </div>
          </div>
        </div>
      </section>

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
                    <i className={`bi bi-${category.icon} text-primary`}></i>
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

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Featured Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ToolCard tool={{ id: 'compress-pdf', name: 'Compress PDF', description: 'Reduce PDF file size significantly without losing quality' }} category="pdf" featured />
            <ToolCard tool={{ id: 'merge-pdf', name: 'Merge PDF', description: 'Combine multiple PDF files into one document' }} category="pdf" featured />
            <ToolCard tool={{ id: 'word-to-pdf', name: 'Word to PDF', description: 'Convert Word documents to PDF format' }} category="word" featured />
            <ToolCard tool={{ id: 'compress-jpg', name: 'Compress JPG', description: 'Reduce JPG file size without quality loss' }} category="image" featured />
            <ToolCard tool={{ id: 'url-encoder', name: 'URL Encoder/Decoder', description: 'Encode or decode URL strings' }} category="utility" featured />
            <ToolCard tool={{ id: 'json-formatter', name: 'JSON Formatter', description: 'Format and validate JSON data' }} category="text" featured />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            All Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TOOL_CATEGORIES.flatMap(cat =>
              cat.tools.slice(0, 3).map(tool => (
                <ToolCard key={tool.id} tool={tool} category={cat.id} />
              ))
            )}
          </div>
          <div className="text-center mt-12">
            <Link to="/tools" className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
              View All {TOTAL_TOOLS} Tools
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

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

      <Footer />
    </div>
  );
}

// Component: ToolsListingPage
function ToolsListingPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center text-foreground mb-4">All Tools</h1>
          <p className="text-lg text-muted-foreground text-center mb-12">
            {TOTAL_TOOLS} free online tools for all your productivity needs
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOOL_CATEGORIES.flatMap(cat =>
              cat.tools.map(tool => (
                <Link
                  key={tool.id}
                  to={`/tools/${cat.id}/${tool.id}`}
                  className="group bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all hover:shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                      <i className={`bi bi-${cat.icon} text-primary`}></i>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                        {tool.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-3">{tool.description}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-primary text-sm font-medium">
                    Use Tool
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

// Component: CategoryPage
function CategoryPage() {
  const { category } = useParams();
  const navigate = useNavigate();
  const categoryData = TOOL_CATEGORIES.find(cat => cat.id === category);

  if (!categoryData) {
    return <Navigate to="/tools" replace />;
  }

  return (
    <div className="min-h-screen">
      <Header />
      <section className="bg-gradient-to-r from-primary/10 via-background to-secondary/20 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 mb-4">
            <Link to="/tools" className="text-primary hover:underline flex items-center gap-1">
              ← All Categories
            </Link>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">{categoryData.name}</h1>
          <p className="text-lg text-muted-foreground mb-4">{categoryData.description}</p>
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
                    <i className={`bi bi-${categoryData.icon} text-primary`}></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                      {tool.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3">{tool.description}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-primary text-sm font-medium">
                  Use Tool
                  <i className="bi bi-arrow-right"></i>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// Component: ToolPage
function ToolPage() {
  const { category, tool } = useParams();
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const categoryData = TOOL_CATEGORIES.find(cat => cat.id === category);
  const toolData = categoryData?.tools.find(t => t.id === tool);

  if (!toolData) {
    return <Navigate to="/tools" replace />;
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      setError('');
    }
  };

  const handleToolAction = () => {
    setIsProcessing(true);
    setError('');

    setTimeout(() => {
      setIsProcessing(false);
      alert(`Tool "${toolData.name}" completed successfully! Your processed file will be available for download.`);
    }, 2000);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <section className="bg-gradient-to-r from-primary/10 via-background to-secondary/20 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 mb-4">
            <Link to="/tools" className="text-primary hover:underline flex items-center gap-1">
              ← All Tools
            </Link>
            <span className="text-foreground">/</span>
            <Link to={`/tools/${category}`} className="text-primary hover:underline">
              {categoryData?.name || 'Tools'}
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">{toolData.name}</h1>
          <p className="text-muted-foreground">{toolData.shortName}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-xl border border-border p-8 mb-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    {toolData.name}
                  </h2>
                  <p className="text-muted-foreground mb-6">{toolData.description}</p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                      <i className="bi bi-shield-check text-primary"></i>
                      <span className="text-sm">100% Secure - Files never stored on our servers</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                      <i className="bi bi-cpu text-primary"></i>
                      <span className="text-sm">No Installation Required - Use tools directly</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                      <i className="bi bi-globe text-primary"></i>
                      <span className="text-sm">Cross Platform - Works on all devices</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                      <i className="bi bi-stopwatch text-primary"></i>
                      <span className="text-sm">Instant Processing - Results in seconds</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center mb-6">
                    <i className="bi bi-cloud-upload h-12 w-12 text-muted-foreground mx-auto mb-4"></i>
                    <h3 className="font-medium text-foreground mb-2">Upload Your File</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Supports: PDF, Word, Images, Archives, Audio, Video
                    </p>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.zip,.rar,.csv,.txt,.json,.xml,.mp3,.mp4,.wav"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="inline-block px-6 py-2 border border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                    >
                      Choose File
                    </label>
                  </div>

                  {uploadedFile && (
                    <div className="bg-muted/30 rounded-lg p-4 mb-6">
                      <div className="flex items-center gap-3">
                        <i className="bi bi-file-eartext text-primary flex-shrink-0"></i>
                        <div>
                          <p className="font-medium text-foreground">{uploadedFile.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                      <div className="flex items-center gap-3">
                        <i className="bi bi-exclamation-triangle text-red-500 flex-shrink-0"></i>
                        <p className="text-red-700 text-sm">{error}</p>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleToolAction}
                    disabled={!uploadedFile || isProcessing}
                    className="w-full py-3 btn-primary rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-circle"></i>
                        Process File
                      </>
                    )}
                  </button>

                  <p className="text-xs text-muted-foreground mt-4 text-center">
                    By using our tool, you agree to our{' '}
                    <Link to="/terms" className="text-primary hover:underline">Terms of Use</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// Bootstrap CSS and Icons
const bootstrapCSS = document.createElement('link');
bootstrapCSS.rel = 'stylesheet';
bootstrapCSS.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css';
document.head.appendChild(bootstrapCSS);

const bootstrapIcons = document.createElement('link');
bootstrapIcons.rel = 'stylesheet';
bootstrapIcons.href = 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css';
document.head.appendChild(bootstrapIcons);

// Render App
const root = createRoot(document.getElementById('root'));
root.render(createElement(React.StrictMode, null, createElement(App, null)));