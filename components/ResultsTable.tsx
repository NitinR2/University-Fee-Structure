import React from 'react';
import { FeeResult, UserInput } from '../types';

interface ResultsTableProps {
  results: FeeResult[];
  inputs: UserInput[];
  loadingIds: string[];
  onDelete: (id: string) => void;
}

export const ResultsTable: React.FC<ResultsTableProps> = ({ results, inputs, loadingIds, onDelete }) => {

  const formatCurrency = (val: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(val);
  };

  const handleCopyToClipboard = () => {
    // Generate TSV for Spreadsheet paste
    const headers = [
      "University (Official)",
      "User Input Name",
      "Program", 
      "Degree", 
      "Residency",
      "Term",
      "Year",
      "Mode",
      "Tuition", 
      "Fees", 
      "Housing", 
      "Food",
      "Books",
      "Other (Transport/Personal)",
      "Total Annual Cost", 
      "Sources"
    ];

    const rows = inputs.map(input => {
      const res = results.find(r => r.inputId === input.id);
      if (!res) return [];
      return [
        res.officialName,
        input.universityName,
        input.programName,
        input.degreeLevel,
        input.residency,
        input.term,
        input.year,
        input.studyMode,
        res.tuition,
        res.mandatoryFees,
        res.housing,
        res.food,
        res.books,
        res.other,
        res.totalAnnualCost,
        res.sources.join(", ")
      ];
    }).filter(row => row.length > 0);

    const tsvContent = [
      headers.join("\t"),
      ...rows.map(r => r.join("\t"))
    ].join("\n");

    navigator.clipboard.writeText(tsvContent);
    alert("Copied to clipboard! You can now paste this directly into Google Sheets or Excel.");
  };

  if (inputs.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
        <p>No colleges added yet. Use the form above to start your research.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
        <h3 className="font-semibold text-gray-800">Fee Comparison Matrix</h3>
        {results.length > 0 && (
          <button 
            onClick={handleCopyToClipboard}
            className="flex items-center gap-2 text-sm text-green-700 bg-green-100 hover:bg-green-200 px-3 py-1.5 rounded-md transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Copy for Google Sheets
          </button>
        )}
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 min-w-[220px]">University / Program</th>
              <th className="px-2 py-3">Tuition</th>
              <th className="px-2 py-3">Fees</th>
              <th className="px-2 py-3">Housing</th>
              <th className="px-2 py-3">Food</th>
              <th className="px-2 py-3">Books</th>
              <th 
                className="px-2 py-3 cursor-help group relative" 
                title="Includes Transportation, Personal Expenses, Loan Fees, etc."
              >
                <div className="flex items-center gap-1">
                  Other 
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                {/* Tooltip for hover */}
                <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-2 bg-gray-800 text-white text-[10px] rounded shadow-lg whitespace-nowrap z-50 normal-case font-normal">
                  Transportation, Personal, Loan Fees
                </div>
              </th>
              <th className="px-4 py-3 bg-indigo-50 text-indigo-900 font-bold text-right">Total</th>
              <th className="px-4 py-3 min-w-[200px]">Notes</th>
              <th className="px-2 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {inputs.map((input) => {
              const result = results.find(r => r.inputId === input.id);
              const isLoading = loadingIds.includes(input.id);

              return (
                <tr key={input.id} className="bg-white border-b hover:bg-gray-50 group">
                  <td className="px-4 py-4 font-medium text-gray-900">
                     {result ? (
                        <div className="text-base font-semibold text-indigo-900">{result.officialName}</div>
                     ) : (
                        <div className="text-base">{input.universityName}</div>
                     )}
                    
                    <div className="text-gray-500 font-normal text-xs mb-2">{input.programName}</div>
                    
                    <div className="flex flex-wrap gap-1">
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-800 border border-gray-200">
                        {input.year}
                      </span>
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-800 border border-gray-200">
                        {input.term}
                      </span>
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-blue-100 text-blue-800">
                        {input.degreeLevel.substring(0, 1)}G
                      </span>
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-purple-100 text-purple-800">
                        {input.residency === 'In-State' ? 'In' : 'Out'}
                      </span>
                       <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${input.studyMode === 'Online' ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-800'}`}>
                         {input.studyMode}
                       </span>
                    </div>
                  </td>
                  
                  {isLoading ? (
                     <td colSpan={7} className="px-4 py-4 text-center text-gray-500 italic">
                       <span className="inline-flex items-center gap-2 animate-pulse">
                         Researching details...
                       </span>
                     </td>
                  ) : result ? (
                    <>
                      <td className="px-2 py-4 text-right font-mono text-xs">{formatCurrency(result.tuition, result.currency)}</td>
                      <td className="px-2 py-4 text-right font-mono text-xs text-gray-600">{formatCurrency(result.mandatoryFees, result.currency)}</td>
                      <td className="px-2 py-4 text-right font-mono text-xs text-gray-600">{formatCurrency(result.housing, result.currency)}</td>
                      <td className="px-2 py-4 text-right font-mono text-xs text-gray-600">{formatCurrency(result.food, result.currency)}</td>
                      <td className="px-2 py-4 text-right font-mono text-xs text-gray-600">{formatCurrency(result.books, result.currency)}</td>
                      <td className="px-2 py-4 text-right font-mono text-xs text-gray-600 border-l border-gray-100 bg-gray-50/50">{formatCurrency(result.other, result.currency)}</td>
                      
                      <td className="px-4 py-4 text-right font-mono font-bold text-indigo-700 bg-indigo-50/50">
                        {formatCurrency(result.totalAnnualCost, result.currency)}
                      </td>
                      <td className="px-4 py-4 text-xs">
                         <div className="max-h-24 overflow-y-auto pr-1 scrollbar-thin">
                           <p className="mb-2 text-gray-600 line-clamp-3" title={result.breakdown}>{result.breakdown}</p>
                           {result.sources.length > 0 && (
                             <div className="space-y-1 border-t pt-1 mt-1">
                               <span className="font-semibold text-gray-500 block text-[10px]">Sources:</span>
                               {result.sources.map((src, idx) => (
                                 <a key={idx} href={src} target="_blank" rel="noreferrer" className="block truncate text-blue-600 hover:underline text-[10px]">
                                   {idx + 1}. {new URL(src).hostname}
                                 </a>
                               ))}
                             </div>
                           )}
                         </div>
                      </td>
                    </>
                  ) : (
                    <td colSpan={7} className="px-4 py-4 text-center text-gray-400 text-xs">
                      Pending
                    </td>
                  )}

                  <td className="px-2 py-4 text-right">
                    <button 
                      onClick={() => onDelete(input.id)}
                      className="text-gray-400 hover:text-red-500 transition p-2 rounded-full hover:bg-red-50"
                      title="Remove from list"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};