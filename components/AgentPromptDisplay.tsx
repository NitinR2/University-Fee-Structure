import React, { useState } from 'react';
import { SYSTEM_PROMPT_TEMPLATE } from '../constants';

export const AgentPromptDisplay: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-800 text-gray-200 rounded-lg overflow-hidden mb-8 text-sm font-mono shadow-inner">
      <div 
        className="px-4 py-3 bg-gray-900 cursor-pointer flex justify-between items-center hover:bg-gray-950 transition"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-bold flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
          System Agent Instructions (View Prompt)
        </span>
        <svg 
          className={`h-4 w-4 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      
      {isOpen && (
        <div className="p-4 whitespace-pre-wrap leading-relaxed text-xs md:text-sm text-gray-300 border-t border-gray-700">
          {SYSTEM_PROMPT_TEMPLATE}
        </div>
      )}
    </div>
  );
};
