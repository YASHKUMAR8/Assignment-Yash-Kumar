'use client';

import { usePagination, DOTS } from '@/hooks/usePagination';

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
}: PaginationProps) {
  const paginationRange = usePagination({
    currentPage,
    totalItems,
    itemsPerPage,
  });
  
  // If there are less than 2 times in pagination range we shall not render the component
  if (currentPage === 0 || (paginationRange && paginationRange.length < 2)) {
    return null;
  }
  
  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };
  
  const lastPage = paginationRange ? paginationRange[paginationRange.length - 1] : 1;

  return (
    <nav className='flex justify-center items-center space-x-2 mt-12'>
      <button
        onClick={onPrevious}
        disabled={currentPage === 1}
        className='px-4 py-2 font-medium bg-white border border-gray-300 rounded-md shadow-sm text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed'
      >
        Previous
      </button>
      
      {paginationRange && paginationRange.map((pageNumber, index) => {
        if (pageNumber === DOTS) {
          return <span key={index} className="px-2 py-2 text-gray-500">&#8230;</span>;
        }

        return (
          <button
            key={index}
            onClick={() => onPageChange(pageNumber as number)}
            className={`w-10 h-10 font-medium rounded-md shadow-sm text-sm transition-colors ${
              currentPage === pageNumber
                ? 'bg-blue-600 text-white border border-blue-600'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {pageNumber}
          </button>
        );
      })}

      <button
        onClick={onNext}
        disabled={currentPage === lastPage}
        className='px-4 py-2 font-medium bg-white border border-gray-300 rounded-md shadow-sm text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed'
      >
        Next
      </button>
    </nav>
  );
}