import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const getPageNumbers = () => {
    const delta = 1; 
    const range = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      range.unshift('...');
    }
    if (currentPage + delta < totalPages - 1) {
      range.push('...');
    }

    range.unshift(1);
    if (totalPages > 1) {
      range.push(totalPages);
    }
    
    return [...new Set(range)];
  };

  if (totalPages <= 1) {
    return null;
  }
  
  const pages = getPageNumbers();

  return (
    <nav className="flex items-center justify-center space-x-1 py-4">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-1 px-3 py-2 rounded-lg bg-dark-2 hover:bg-dark-3 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-semibold"
      >
        <ChevronLeftIcon className="h-4 w-4" />
        <span className="hidden sm:inline">Prev</span>
      </button>

      {pages.map((page, index) =>
        typeof page === 'number' ? (
          <button
            key={`${page}-${index}`}
            onClick={() => onPageChange(page)}
            className={`w-9 h-9 flex items-center justify-center text-sm font-semibold rounded-lg transition-colors ${
              currentPage === page
                ? 'border-2 border-purple-600 text-white'
                : 'text-gray-300 hover:bg-dark-2'
            }`}
          >
            {page}
          </button>
        ) : (
          <span key={index} className="w-9 h-9 flex items-center justify-center text-sm text-gray-400">
            {page}
          </span>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-1 px-3 py-2 rounded-lg bg-dark-2 hover:bg-dark-3 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-semibold"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRightIcon className="h-4 w-4" />
      </button>
    </nav>
  );
};

export default Pagination;
