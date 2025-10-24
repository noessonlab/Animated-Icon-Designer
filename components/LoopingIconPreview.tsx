import React, { useState, useEffect } from 'react';

interface LoopingIconPreviewProps {
  frames: string[];
}

const LoopingIconPreview: React.FC<LoopingIconPreviewProps> = ({ frames }) => {
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);

  useEffect(() => {
    if (!frames || frames.length === 0) return;

    // Total animation duration of 1.5s, distributed across all frames
    const intervalDuration = 1500 / frames.length; 
    const intervalId = setInterval(() => {
      setCurrentFrameIndex(prevIndex => (prevIndex + 1) % frames.length);
    }, intervalDuration);

    return () => clearInterval(intervalId);
  }, [frames]);

  return (
    <div className="bg-slate-100/50 rounded-lg p-8 flex justify-center items-center aspect-square w-full border-2 border-dashed border-gray-300/70">
      <div
        className="w-40 h-40 text-gray-800"
        dangerouslySetInnerHTML={{ __html: frames[currentFrameIndex] || '' }}
      />
    </div>
  );
};

export default LoopingIconPreview;
