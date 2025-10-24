import React, { useState } from 'react';

interface CodeBlockProps {
  language: string;
  code: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ language, code }) => {
  const [copyText, setCopyText] = useState<string>('Copy');

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopyText('Copied!');
    setTimeout(() => {
      setCopyText('Copy');
    }, 2000);
  };

  return (
    <div className="bg-gray-50/70 rounded-lg overflow-hidden border border-gray-200/80">
      <div className="flex justify-between items-center px-4 py-2 bg-transparent border-b border-gray-200/80">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{language}</span>
        <button
          onClick={handleCopy}
          className="text-gray-500 hover:text-gray-800 text-xs font-semibold py-1 px-2 rounded-md transition-colors duration-200"
        >
          {copyText}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto">
        <code className="text-sm text-gray-800 font-mono">{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;