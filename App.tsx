
import React, { useState, useCallback } from 'react';
import { GeneratedIcon } from './types';
import { generateAnimatedIcon } from './services/geminiService';
import Loader from './components/Loader';
import CodeBlock from './components/CodeBlock';
import LoopingIconPreview from './components/LoopingIconPreview';
import FrameSequence from './components/FrameSequence';

// --- UI & Icon Components ---

const BackArrowIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
  </svg>
);

const WindowIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-1.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25A2.25 2.25 0 015.25 3h9.75a2.25 2.25 0 012.25 2.25z" />
  </svg>
);

const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
  </svg>
);

const IconPlaceholder: React.FC = () => (
  <div className="bg-slate-100/50 rounded-lg p-8 flex flex-col justify-center items-center text-center aspect-square w-full h-full border-2 border-dashed border-gray-300/70">
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-16 h-16 text-gray-400 mb-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.158 0a.225.225 0 0 1 .225-.225h.008a.225.225 0 0 1 .225.225v.008a.225.225 0 0 1-.225.225h-.008a.225.225 0 0 1-.225-.225V8.25Z" />
    </svg>
    <p className="text-gray-500 font-medium">Your generated icon will appear here</p>
    <p className="text-gray-400 text-sm mt-1">Ready to bring your ideas to life?</p>
  </div>
);

const FlowStep: React.FC<{ icon: React.ReactNode, title: string, children: React.ReactNode, isLast?: boolean }> = ({ icon, title, children, isLast = false }) => (
  <div className={`relative pl-12 ${isLast ? '' : 'pb-8'}`}>
    {!isLast && <div className="absolute left-[15px] top-1.5 h-full w-px bg-gray-200"></div>}
    <div className="absolute left-0 top-0 flex items-center">
      <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-blue-200 flex items-center justify-center font-bold text-blue-600">
          {icon}
      </div>
    </div>
    <div className="pt-1">
      <p className="font-semibold text-gray-800 mb-2 text-left">{title}</p>
      {children}
    </div>
  </div>
);

const App: React.FC = () => {
  const [iconDescription, setIconDescription] = useState<string>('');
  const [animationDescription, setAnimationDescription] = useState<string>('');
  const [generatedIcon, setGeneratedIcon] = useState<GeneratedIcon | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentFrame, setCurrentFrame] = useState<number>(0);

  const handleGenerate = useCallback(async () => {
    if (!iconDescription || !animationDescription) {
      setError('Please provide both an icon and an animation description.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedIcon(null);
    setCurrentFrame(0);

    try {
      const result = await generateAnimatedIcon(iconDescription, animationDescription);
      setGeneratedIcon(result);
    } catch (err: any)
    {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [iconDescription, animationDescription]);
  
  return (
    <div className="min-h-screen text-gray-800 font-sans antialiased p-4 sm:p-6 lg:p-8">
      <header className="flex justify-between items-center text-gray-500 mb-4 max-w-7xl mx-auto">
        <button className="hover:text-gray-800 transition-colors"><BackArrowIcon className="w-6 h-6" /></button>
        <button className="hover:text-gray-800 transition-colors"><WindowIcon className="w-6 h-6" /></button>
      </header>

      <main className="bg-white/60 backdrop-blur-lg rounded-2xl shadow-lg border border-white/80 p-6 md:p-10 lg:p-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Left Column: Inputs & Code */}
          <div>
            <div className="max-w-xl mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-2">Animated Icon Designer</h1>
              <p className="text-gray-600 text-base sm:text-lg">Bring your ideas to life with AI-powered animated SVG icons. Describe your vision, and watch it become a reality.</p>
            </div>
            
            <FlowStep icon={1} title="Describe your icon">
              <textarea
                rows={3}
                value={iconDescription}
                onChange={(e) => setIconDescription(e.target.value)}
                placeholder="e.g., a paper plane, a magnifying glass, a coffee cup"
                className="w-full p-3 bg-white/80 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow resize-y"
                disabled={isLoading}
              />
            </FlowStep>
            
            <FlowStep icon={2} title="Describe the animation">
               <textarea
                rows={3}
                value={animationDescription}
                onChange={(e) => setAnimationDescription(e.target.value)}
                placeholder="e.g., smoothly flying in a circle, pulsing gently, steaming upwards"
                className="w-full p-3 bg-white/80 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow resize-y"
                disabled={isLoading}
              />
            </FlowStep>
            
            <FlowStep icon={<SparklesIcon className="w-5 h-5 text-blue-600"/>} title="Make the magic happen">
              <button
                  onClick={handleGenerate}
                  disabled={isLoading || !iconDescription || !animationDescription}
                  className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:scale-105"
                >
                  {isLoading ? 'Generating...' : 'Generate Icon'}
              </button>
              {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
            </FlowStep>

            {generatedIcon && (
               <FlowStep icon={3} title="Get your code" isLast>
                 <div className="space-y-6 w-full">
                   <CodeBlock language="SVG" code={generatedIcon.svg} />
                   <CodeBlock language="CSS" code={generatedIcon.css} />
                 </div>
               </FlowStep>
            )}
          </div>

          {/* Right Column: Visual Previews */}
          <div className="flex flex-col justify-center items-center">
            {isLoading && <Loader />}
            {!isLoading && !generatedIcon && <IconPlaceholder />}
            {!isLoading && generatedIcon && (
              <div className="w-full animate-fade-in flex flex-col">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 text-left">Animated Result</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div>
                      <p className="text-sm font-medium text-gray-600 mb-2 text-center">Looping Animation</p>
                      <LoopingIconPreview frames={generatedIcon.frames} />
                  </div>
                  <div>
                      <p className="text-sm font-medium text-gray-600 mb-2 text-center">Frame Scrubber</p>
                      <div className="bg-slate-100/50 rounded-lg p-8 flex justify-center items-center aspect-square w-full border-2 border-dashed border-gray-300/70">
                          <div
                              className="w-40 h-40 text-gray-800"
                              dangerouslySetInnerHTML={{ __html: generatedIcon.frames[currentFrame] }}
                          />
                      </div>
                      <input
                          type="range"
                          min="0"
                          max={generatedIcon.frames.length - 1}
                          value={currentFrame}
                          onChange={(e) => setCurrentFrame(parseInt(e.target.value, 10))}
                          className="range-slider mt-4 w-full"
                      />
                  </div>
                </div>
                
                <FrameSequence frames={generatedIcon.frames} />
              </div>
            )}
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default App;
