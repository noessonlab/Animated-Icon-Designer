import React from 'react';

interface IconPreviewProps {
  svgCode: string;
  cssCode: string;
}

const IconPreview: React.FC<IconPreviewProps> = ({ svgCode, cssCode }) => {
  return (
    <div className="bg-slate-100/50 rounded-lg p-8 flex justify-center items-center aspect-square w-full border-2 border-dashed border-gray-300/70">
      <style>{cssCode}</style>
      <div
        className="w-40 h-40 text-gray-800"
        dangerouslySetInnerHTML={{ __html: svgCode }}
      />
    </div>
  );
};

export default IconPreview;