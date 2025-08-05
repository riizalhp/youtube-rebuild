
import React, { useState, useCallback } from 'react';
import { generateVideoIdea } from '../services/geminiService';
import { CloseIcon, SparklesIcon } from './Icons';

interface GeminiIdeaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GeminiIdeaModal: React.FC<GeminiIdeaModalProps> = ({ isOpen, onClose }) => {
  const [idea, setIdea] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateIdea = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setIdea('');
    try {
      const generatedIdea = await generateVideoIdea();
      setIdea(generatedIdea);
    } catch (err) {
      setError('Failed to generate an idea. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-dark-2 rounded-2xl shadow-xl w-full max-w-lg relative p-8 transform transition-all"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
          <CloseIcon />
        </button>

        <div className="flex flex-col items-center text-center">
            <div className="p-3 bg-blue-500/20 rounded-full mb-4">
                <SparklesIcon className="h-8 w-8 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Stuck for an idea?</h2>
            <p className="text-gray-400 mb-6">Let AI be your creative partner. Generate a unique video idea to kickstart your next masterpiece.</p>

            {isLoading ? (
                <div className="h-24 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                </div>
            ) : error ? (
                <div className="h-24 flex items-center justify-center text-red-400 bg-red-500/10 p-4 rounded-lg">
                    {error}
                </div>
            ) : idea && (
                <div className="h-auto min-h-24 w-full bg-dark-3 p-4 rounded-lg text-left my-4 animate-fade-in">
                    <p className="text-light-1">{idea}</p>
                </div>
            )}

            <button
                onClick={handleGenerateIdea}
                disabled={isLoading}
                className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors mt-4"
            >
                <SparklesIcon className="mr-2"/>
                {isLoading ? 'Generating...' : idea ? 'Generate Another' : 'Generate Idea'}
            </button>
        </div>
      </div>
    </div>
  );
};

export default GeminiIdeaModal;
