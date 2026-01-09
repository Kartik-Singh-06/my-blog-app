import Link from 'next/link';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

export default function Pagination({ currentPage, totalPosts, postsPerPage }) {
  const totalPages = Math.ceil(totalPosts / postsPerPage);
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
      <div className="text-sm text-gray-600">
        Showing page <span className="font-bold text-gray-900">{currentPage}</span> of
        <span className="font-bold text-gray-900">{" " + totalPages}</span>
      </div>
      <div className="flex items-center gap-2">
        {/* Previous Button */}
        <Link 
          href={`/blog?page=${currentPage > 1 ? currentPage - 1 : 1}`}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
            currentPage === 1
              ? 'opacity-50 cursor-not-allowed bg-gray-100 text-gray-400'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:shadow-sm'
          }`}
          disabled={currentPage === 1}
        >
          <ChevronLeft size={18} />
          <span className="hidden sm:inline">Previous</span>
        </Link>

        {/* Page Numbers */}
        <div className="flex items-center gap-1">
          {/* First page */}
          {!pageNumbers.includes(1) && (
            <>
              <Link 
                href={`/blog?page=1`}
                className="px-3 py-2 min-w-[40px] text-center rounded-lg font-medium bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:shadow-sm transition-all"
              >
                1
              </Link>
              {!pageNumbers.includes(2) && (
                <span className="px-2 text-gray-400">
                  <MoreHorizontal size={20} />
                </span>
              )}
            </>
          )}

          {/* Middle pages */}
          {pageNumbers.map(pageNum => (
            <Link 
              key={pageNum}
              href={`/blog?page=${pageNum}`}
              className={`px-3 py-2 min-w-[40px] text-center rounded-lg font-medium transition-all ${
                pageNum === currentPage
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:shadow-sm'
              }`}
            >
              {pageNum}
            </Link>
          ))}

          {/* Last page */}
          {!pageNumbers.includes(totalPages) && (
            <>
              {!pageNumbers.includes(totalPages - 1) && (
                <span className="px-2 text-gray-400">
                  <MoreHorizontal size={20} />
                </span>
              )}
              <Link 
                href={`/blog?page=${totalPages}`}
                className="px-3 py-2 min-w-[40px] text-center rounded-lg font-medium bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:shadow-sm transition-all"
              >
                {totalPages}
              </Link>
            </>
          )}
        </div>

        {/* Next Button */}
        <Link 
          href={`/blog?page=${currentPage < totalPages ? currentPage + 1 : totalPages}`}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
            currentPage === totalPages
              ? 'opacity-50 cursor-not-allowed bg-gray-100 text-gray-400'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:shadow-sm'
          }`}
          disabled={currentPage === totalPages}
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={18} />
        </Link>
      </div>

      
    </div>
  );
}