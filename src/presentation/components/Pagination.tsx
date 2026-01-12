'use client';
import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null; // hide if only 1 page

  return (
    <div className="flex justify-end items-center gap-3 mt-4">
      <div className="text-sm text-gray-600">
        Page {currentPage} of {totalPages}
      </div>

      <div className="flex items-center gap-1">
        {/* First page */}
        <button
          className="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-40"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
        >
          «
        </button>

        {/* Previous */}
        {currentPage > 2 && (
          <>
            <button
              className="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200"
              onClick={() => onPageChange(1)}
            >
              1
            </button>
            {currentPage > 3 && <span className="px-1">...</span>}
          </>
        )}

        {currentPage > 1 && (
          <button
            className="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200"
            onClick={() => onPageChange(currentPage - 1)}
          >
            {currentPage - 1}
          </button>
        )}

        {/* Active page */}
        <button className="px-2 py-1 rounded bg-blue-500 text-white font-medium">
          {currentPage}
        </button>

        {currentPage < totalPages && (
          <button
            className="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200"
            onClick={() => onPageChange(currentPage + 1)}
          >
            {currentPage + 1}
          </button>
        )}

        {currentPage < totalPages - 1 && (
          <>
            {currentPage < totalPages - 2 && <span className="px-1">...</span>}
            <button
              className="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200"
              onClick={() => onPageChange(totalPages)}
            >
              {totalPages}
            </button>
          </>
        )}

        {/* Last page */}
        <button
          className="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-40"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
        >
          »
        </button>
      </div>
    </div>
  );
};

export default Pagination;
