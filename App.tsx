import React, { useState, useCallback } from 'react';
import { InputForm } from './components/InputForm';
import { ResultsTable } from './components/ResultsTable';
import { AgentPromptDisplay } from './components/AgentPromptDisplay';
import { UserInput, FeeResult } from './types';
import { fetchCollegeFees } from './services/geminiService';

const App: React.FC = () => {
  const [inputs, setInputs] = useState<UserInput[]>([]);
  const [results, setResults] = useState<FeeResult[]>([]);
  const [loadingIds, setLoadingIds] = useState<string[]>([]);

  const handleAddInput = (newInput: UserInput) => {
    setInputs((prev) => [...prev, newInput]);
  };

  const handleDeleteInput = (id: string) => {
    setInputs(prev => prev.filter(input => input.id !== id));
    setResults(prev => prev.filter(res => res.inputId !== id));
    setLoadingIds(prev => prev.filter(loadId => loadId !== id));
  };

  const handleCalculateAll = useCallback(async () => {
    // Find inputs that don't have results yet
    const pendingInputs = inputs.filter(input => !results.some(r => r.inputId === input.id));
    
    if (pendingInputs.length === 0) {
      alert("All added colleges have already been calculated.");
      return;
    }

    setLoadingIds(prev => [...prev, ...pendingInputs.map(i => i.id)]);

    // Process sequentially to handle rate limits politely, though parallel is possible
    for (const input of pendingInputs) {
      try {
        const result = await fetchCollegeFees(input);
        setResults(prev => [...prev, result]);
      } catch (error) {
        console.error(`Failed to fetch for ${input.universityName}`, error);
        // Add a placeholder error result or handle graceful degradation here
      } finally {
        setLoadingIds(prev => prev.filter(id => id !== input.id));
      }
    }
  }, [inputs, results]);

  const handleClearAll = () => {
    if(window.confirm("Are you sure you want to clear all data?")) {
      setInputs([]);
      setResults([]);
      setLoadingIds([]);
    }
  }

  return (
    <div className="min-h-screen pb-20">
      <header className="bg-indigo-700 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">University Fee Structure</h1>
            <p className="text-indigo-200 text-xs hidden sm:block">AI-Powered Tuition & Fee Research Assistant</p>
          </div>
          <div className="flex gap-2">
             {/* API Key Placeholder (In a real app, handled via env/backend, here handled via env) */}
             <div className="text-xs text-indigo-200 bg-indigo-800 px-3 py-1 rounded-full border border-indigo-600">
               Gemini 3 Powered
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Agent Persona Display */}
        <AgentPromptDisplay />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Input */}
          <div className="lg:col-span-1 space-y-6">
            <InputForm onAdd={handleAddInput} />
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg shadow-sm">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-blue-700">
                    Add multiple colleges to the list. When ready, click "Analyze Fees" to have the agent research all pending entries simultaneously using Google Search grounding.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: List & Results */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Actions Bar */}
            {inputs.length > 0 && (
              <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <span className="font-semibold text-gray-700">
                  {inputs.length} College{inputs.length !== 1 ? 's' : ''} in List
                </span>
                <div className="space-x-3">
                  <button 
                    onClick={handleClearAll}
                    className="text-red-600 hover:text-red-800 text-sm font-medium px-3 py-2 transition"
                  >
                    Clear All
                  </button>
                  <button 
                    onClick={handleCalculateAll}
                    disabled={loadingIds.length > 0}
                    className={`
                      text-white font-medium rounded-lg text-sm px-5 py-2.5 focus:outline-none transition shadow-md
                      ${loadingIds.length > 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-300'}
                    `}
                  >
                    {loadingIds.length > 0 ? 'Analyzing...' : 'Analyze Fees'}
                  </button>
                </div>
              </div>
            )}

            <ResultsTable 
              inputs={inputs} 
              results={results} 
              loadingIds={loadingIds}
              onDelete={handleDeleteInput}
            />

          </div>
        </div>
      </main>
    </div>
  );
};

export default App;