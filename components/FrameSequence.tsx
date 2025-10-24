import React from 'react';

interface FrameSequenceProps {
  frames: string[];
}

const FrameSequence: React.FC<FrameSequenceProps> = ({ frames }) => {

  if (!frames || frames.length === 0) {
    return null;
  }

  return (
    <div className="mt-8 animate-fade-in">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 text-left">Animation Sequence</h3>
      {/* Increased column gap (gap-x-8) to make space for the labels positioned to the left of each frame */}
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-x-8 gap-y-4">
        {frames.map((frameSvg, index) => (
          // Each grid item is a relative container to allow for absolute positioning of the label
          <div key={index} className="relative flex items-center justify-center">
            
            {/* The label is positioned absolutely, to the left of the frame container */}
            <div className="absolute left-0 top-1/2 -translate-x-full -translate-y-1/2 pr-2">
              <p className="text-sm font-medium text-gray-500 text-right">
                {index + 1}
              </p>
            </div>

            {/* The frame preview box */}
            <div className="w-full bg-slate-100/50 rounded-lg p-2 flex items-center justify-center border border-gray-200/80 aspect-square group">
              <div
                className="w-full h-full text-gray-700"
                dangerouslySetInnerHTML={{ __html: frameSvg }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FrameSequence;