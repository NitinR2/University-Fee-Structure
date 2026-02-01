import React, { useState } from 'react';
import { UserInput, DegreeLevel, Residency, Term, StudyMode } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface InputFormProps {
  onAdd: (input: UserInput) => void;
}

export const InputForm: React.FC<InputFormProps> = ({ onAdd }) => {
  const [degreeLevel, setDegreeLevel] = useState<DegreeLevel>('Undergraduate');
  const [universityName, setUniversityName] = useState('');
  const [residency, setResidency] = useState<Residency>('In-State');
  const [programName, setProgramName] = useState('');
  const [major, setMajor] = useState('');
  const [minor, setMinor] = useState('');
  
  // New fields
  const [term, setTerm] = useState<Term>('Fall');
  const [year, setYear] = useState('2025');
  const [studyMode, setStudyMode] = useState<StudyMode>('In-Person');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!universityName || !programName) return;

    const newInput: UserInput = {
      id: uuidv4(),
      degreeLevel,
      universityName,
      residency,
      programName,
      major: major || undefined,
      minor: minor || undefined,
      term,
      year,
      studyMode,
    };

    onAdd(newInput);
    
    // Reset specific fields for easier multi-entry
    setUniversityName('');
    setMajor('');
    setMinor('');
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 mb-8">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Add Fee Structure Request
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Degree Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Degree Level</label>
            <select 
              value={degreeLevel}
              onChange={(e) => setDegreeLevel(e.target.value as DegreeLevel)}
              className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            >
              <option value="Undergraduate">Undergraduate</option>
              <option value="Postgraduate">Postgraduate</option>
            </select>
          </div>

          {/* Residency */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Residency Status</label>
            <select 
              value={residency}
              onChange={(e) => setResidency(e.target.value as Residency)}
              className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            >
              <option value="In-State">In-State (Resident)</option>
              <option value="Out-of-State">Out-of-State (Non-Resident)</option>
            </select>
          </div>

          {/* University Name */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">University / College Name</label>
            <input 
              type="text"
              required
              placeholder="e.g. University of California, Berkeley"
              value={universityName}
              onChange={(e) => setUniversityName(e.target.value)}
              className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            />
          </div>

          {/* Program Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Program Name</label>
            <input 
              type="text"
              required
              placeholder="e.g. Computer Science (or 'General' / 'Undecided')"
              value={programName}
              onChange={(e) => setProgramName(e.target.value)}
              className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            />
          </div>

          {/* Major (Optional) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Major (Optional)</label>
            <input 
              type="text"
              placeholder="e.g. Artificial Intelligence"
              value={major}
              onChange={(e) => setMajor(e.target.value)}
              className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            />
          </div>

          {/* Minor (Optional) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Minor (Optional)</label>
            <input 
              type="text"
              placeholder="e.g. Mathematics"
              value={minor}
              onChange={(e) => setMinor(e.target.value)}
              className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            />
          </div>

          {/* Term Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Term</label>
            <select 
              value={term}
              onChange={(e) => setTerm(e.target.value as Term)}
              className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            >
              <option value="Fall">Fall</option>
              <option value="Spring">Spring</option>
              <option value="Summer">Summer</option>
              <option value="Winter">Winter</option>
            </select>
          </div>

          {/* Year Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Academic Year</label>
            <select 
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            >
              <option value="2025">2025</option>
              <option value="2026">2026</option>
              <option value="2027">2027</option>
              <option value="2028">2028</option>
            </select>
          </div>

          {/* Study Mode */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Mode of Study</label>
            <div className="grid grid-cols-2 gap-4">
              <label className={`
                cursor-pointer border rounded-lg p-3 flex items-center justify-center gap-2 transition
                ${studyMode === 'In-Person' ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'border-gray-200 hover:bg-gray-50'}
              `}>
                <input 
                  type="radio" 
                  name="studyMode" 
                  value="In-Person"
                  checked={studyMode === 'In-Person'}
                  onChange={() => setStudyMode('In-Person')}
                  className="hidden"
                />
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                In-Person
              </label>

              <label className={`
                cursor-pointer border rounded-lg p-3 flex items-center justify-center gap-2 transition
                ${studyMode === 'Online' ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'border-gray-200 hover:bg-gray-50'}
              `}>
                <input 
                  type="radio" 
                  name="studyMode" 
                  value="Online"
                  checked={studyMode === 'Online'}
                  onChange={() => setStudyMode('Online')}
                  className="hidden"
                />
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Online
              </label>
            </div>
          </div>
        </div>

        <div className="pt-4 text-right">
          <button 
            type="submit"
            className="text-white bg-indigo-700 hover:bg-indigo-800 focus:ring-4 focus:ring-indigo-300 font-medium rounded-lg text-sm px-6 py-2.5 focus:outline-none transition shadow-lg shadow-indigo-500/30"
          >
            Add to List
          </button>
        </div>
      </form>
    </div>
  );
};