import React, { useState, useRef, useCallback } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { MultiPageBrochureContent, Theme } from './types';
import { generateBrochureContent, generateBrochureImages } from './services/geminiService';
import { BrochurePreview } from './components/BrochurePreview';
import { Loader } from './components/Loader';
import { IconGenerator, IconDownload, IconCheck } from './components/IconComponents';
import { themes } from './themes';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [numPages, setNumPages] = useState<number>(10);
  const [selectedTheme, setSelectedTheme] = useState<Theme>(themes[0]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [brochureContent, setBrochureContent] = useState<MultiPageBrochureContent | null>(null);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  const brochureRef = useRef<HTMLDivElement>(null);

  const handleGenerateBrochure = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a description for your brochure.');
      return;
    }
    if (numPages < 4 || numPages > 12) {
      setError('Please choose an approximate page count between 4 and 12.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setBrochureContent(null);
    setGeneratedImages([]);

    try {
      setLoadingMessage(`Analyzing creative brief & outlining content...`);
      const content = await generateBrochureContent(prompt, numPages);
      setBrochureContent(content);

      setLoadingMessage('Art directing and generating stunning visuals...');
      const imagePrompts = [
        content.coverPage.imagePrompt,
        ...content.sections.flatMap(section => section.pages.map(p => p.imagePrompt))
      ];
      const images = await generateBrochureImages(imagePrompts);
      setGeneratedImages(images);

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, [prompt, numPages]);

  const handleDownloadPdf = async () => {
    if (!brochureRef.current) {
      setError('Could not find the brochure element to download.');
      return;
    }
    
    const scaledContainer = brochureRef.current.parentElement;
    const originalTransform = scaledContainer ? scaledContainer.style.transform : '';

    setLoadingMessage(`Assembling your print-ready brochure...`);
    setIsLoading(true);
    setError(null);

    try {
      if (scaledContainer) {
        scaledContainer.style.transform = 'scale(1)';
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'cm',
        format: [21, 29.5]
      });
      
      const pagesContainer = brochureRef.current.children[0];
      if (!pagesContainer) {
        throw new Error("Could not find the container with brochure pages.");
      }
      const pages = pagesContainer.children;

      if(pages.length === 0) {
        throw new Error("No pages found to render in PDF.");
      }

      for (let i = 0; i < pages.length; i++) {
        const page = pages[i] as HTMLElement;
        setLoadingMessage(`Rendering page ${i + 1} of ${pages.length}...`);
        
        const canvas = await html2canvas(page, {
          scale: 2,
          useCORS: true,
          logging: false,
          width: page.offsetWidth,
          height: page.offsetHeight,
        });
        
        const imgData = canvas.toDataURL('image/png', 1.0);
        
        if (i > 0) {
          pdf.addPage([21, 29.5], 'portrait');
        }
        pdf.addImage(imgData, 'PNG', 0, 0, 21, 29.5, undefined, 'FAST');
      }
      
      pdf.save(`brochure_${pages.length}_pages.pdf`);

    } catch(err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Failed to generate PDF. Please try again.');
    } finally {
      if (scaledContainer) {
        scaledContainer.style.transform = originalTransform;
      }
      setIsLoading(false);
      setLoadingMessage('');
    }
  };


  return (
    <div className="min-h-screen bg-brand-background font-sans p-4 sm:p-8 flex flex-col items-center">
      <header className="w-full max-w-5xl text-center mb-8">
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">
          print<span className="text-brand-orange-light">FAST</span>
        </h1>
        <p className="text-xl md:text-2xl text-brand-text mt-2">AI Multi-Page Brochure Creator</p>
      </header>

      <main className="w-full max-w-5xl flex-grow">
        <div className="bg-brand-surface rounded-xl shadow-2xl p-6 border border-white/10">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
             <div className="md:col-span-3">
                <label htmlFor="prompt-input" className="block text-lg font-semibold text-white mb-2">
                  1. Describe your business or event
                </label>
                <textarea
                  id="prompt-input"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., 'An eco-friendly luxury skincare brand using rare botanicals from the Amazon. Target audience is millennials who value sustainability and clean beauty...'"
                  className="w-full h-32 p-4 bg-brand-background/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-brand-orange-light focus:border-brand-orange-light transition-all duration-300 resize-none"
                  disabled={isLoading}
                />
            </div>
             <div>
                <label htmlFor="num-pages-input" className="block text-lg font-semibold text-white mb-2">
                  2. Approx. Pages
                </label>
                <input
                  id="num-pages-input"
                  type="number"
                  value={numPages}
                  onChange={(e) => setNumPages(parseInt(e.target.value, 10))}
                  min="4"
                  max="12"
                  className="w-full h-32 p-4 bg-brand-background/50 border border-white/20 rounded-lg text-white text-center text-4xl font-bold focus:ring-2 focus:ring-brand-orange-light focus:border-brand-orange-light transition-all duration-300"
                  disabled={isLoading}
                />
             </div>
          </div>

          <div className="mt-6">
              <label className="block text-lg font-semibold text-white mb-3">3. Choose a Theme</label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {themes.map(theme => (
                      <button 
                          key={theme.name}
                          onClick={() => setSelectedTheme(theme)}
                          disabled={isLoading}
                          className={`relative text-left p-4 rounded-lg border-2 transition-all duration-200 ${selectedTheme.name === theme.name ? 'border-brand-orange-light scale-105' : 'border-white/20 hover:border-white/50'}`}
                      >
                          <div className="flex space-x-2 mb-2">
                            <div className="w-1/3 h-4 rounded" style={{backgroundColor: theme.colors.primary}}></div>
                            <div className="w-1/3 h-4 rounded" style={{backgroundColor: theme.colors.secondary}}></div>
                            <div className="w-1/3 h-4 rounded" style={{backgroundColor: theme.colors.text}}></div>
                          </div>
                          <p className="font-bold text-white">{theme.name}</p>
                          <p className="text-sm text-gray-400">{theme.description}</p>
                          {selectedTheme.name === theme.name && (
                              <div className="absolute top-2 right-2 bg-brand-orange-light rounded-full p-1 text-white">
                                  <IconCheck className="w-4 h-4" />
                              </div>
                          )}
                      </button>
                  ))}
              </div>
          </div>

           <div className="mt-8">
              <button
                onClick={handleGenerateBrochure}
                disabled={isLoading || !prompt.trim()}
                className="w-full flex items-center justify-center gap-3 bg-brand-orange-DEFAULT hover:bg-brand-orange-dark disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105 duration-300 ease-in-out text-xl"
              >
                <IconGenerator />
                {isLoading && loadingMessage ? loadingMessage : 'Create My Brochure'}
              </button>
            </div>
          {error && <div className="mt-4 p-3 bg-red-500/20 text-red-300 border border-red-500 rounded-lg">{error}</div>}
        </div>

        {isLoading && !brochureContent && <Loader message={loadingMessage} />}
        
        {brochureContent && (
          <div className="mt-12">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-3xl font-bold text-white">Your Brochure Preview</h2>
              <button
                onClick={handleDownloadPdf}
                disabled={isLoading}
                className="flex items-center justify-center gap-2 bg-brand-blue-light hover:bg-brand-blue disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-bold py-2 px-5 rounded-lg shadow-lg transition-transform transform hover:scale-105 duration-300"
              >
                <IconDownload />
                {isLoading && loadingMessage ? loadingMessage : 'Download PDF'}
              </button>
            </div>
            <div className="bg-black/20 p-4 rounded-xl overflow-auto" style={{maxHeight: '70vh'}}>
               <div className="transform scale-[0.4] sm:scale-[0.6] md:scale-[0.8] origin-top mx-auto w-min">
                 <div ref={brochureRef}>
                    <BrochurePreview content={brochureContent} images={generatedImages} theme={selectedTheme} />
                 </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <footer className="w-full max-w-5xl text-center mt-12 text-gray-500 text-sm">
        <p>Powered by Google Gemini. Images are AI-generated and for illustrative purposes only.</p>
      </footer>
    </div>
  );
};

export default App;