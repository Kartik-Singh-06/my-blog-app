import BlogCard from "../../components/BlogCard";
import Pagination from "../../components/Pagination";
import { Newspaper } from 'lucide-react';

async function fetchPosts(offset, limit) {
  const res = await fetch(
    `https://api.slingacademy.com/v1/sample-data/blog-posts?offset=${offset}&limit=${limit}`
  );
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default async function BlogPage({ searchParams }) {
  const searchParamsObj = await searchParams;
  const page = Math.max(1, parseInt(searchParamsObj.page || "1"));
  const postsPerPage = 9;
  const offset = (page - 1) * postsPerPage;

  let posts = [];
  let totalPosts = 100;

  try {
    const data = await fetchPosts(offset, postsPerPage);
    posts = data.blogs || [];
    totalPosts = data.total_items || totalPosts;
  } catch (error) {
    console.error("Error fetching posts:", error);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600/5 to-purple-600/5">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full mb-6">
              <Newspaper size={18} />
              <span className="text-sm font-medium">Blog & Articles</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight tracking-tight">
              Latest <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Blog Posts</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Discover insightful articles on technology, development, design, and more from our expert writers.
            </p>
          </div>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="container mx-auto px-4 pb-20">
        {posts.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No Posts Found</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Check back soon for new articles and updates.
            </p>
          </div>
        ) : (
          <>
            <div className="max-w-7xl mx-auto mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            </div>

            <div className="max-w-7xl mx-auto mt-16">
              <Pagination
                currentPage={page}
                totalPosts={totalPosts}
                postsPerPage={postsPerPage}
              />
            </div>
          </>
        )}
    
      </div>

    </div>
  );
}