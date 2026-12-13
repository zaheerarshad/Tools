import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, FileText, Shield, Brain, Globe, Clock, AlertCircle, CheckCircle, Upload } from 'lucide-react';
import { TOOL_CATEGORIES, TOOLS_CONFIG } from '../data/tools';
import SEOHead from '../components/SEOHead';

const ToolPage = () => {
  const { category, tool } = useParams();
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const categoryData = TOOL_CATEGORIES.find(cat => cat.id === category);
  const toolData = categoryData?.tools.find(t => t.id === tool);

  if (!toolData) {
    return (
      <div className="min-h-screen">
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-3xl font-bold text-foreground mb-4">Tool Not Found</h1>
          <Link to="/tools" className="text-primary hover:underline">
            View all tools
          </Link>
        </div>
      </div>
    );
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
      <SEOHead title={toolData.seo?.title} />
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
          <p className="text-lg text-muted-foreground">{toolData.shortName}</p>
          <p className="text-sm text-primary mt-2">{toolData.description}</p>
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
                      <Shield className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm">100% Secure - Files never stored on our servers</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                      <Brain className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm">No Installation Required - Use tools directly</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                      <Globe className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm">Cross Platform - Works on all devices</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                      <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm">Instant Processing - Results in seconds</span>
                    </div>
                  </div>

                  <Link
                    to={`/tools/${category}/${tool}/advanced`}
                    className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                  >
                    Advanced Options
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                <div>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center mb-6">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-medium text-foreground mb-2">Upload Your File</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Supports: PDF, Word, Images, Archives, Audio, Video
                    </p>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.zip,.rar,.csv,.txt,.json,.xml,.mp3,.mp4,.wav,.mp4"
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
                        <FileText className="h-5 w-5 text-primary flex-shrink-0" />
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
                        <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                        <p className="text-red-700 text-sm">{error}</p>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleToolAction}
                    disabled={!uploadedFile || isProcessing}
                    className="w-full py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-5 w-5" />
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
    </div>
  );
};

export default ToolPage;