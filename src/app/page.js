import { ArrowRight, Sparkles, TrendingUp, Users } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50/50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Gradients Effect */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-4 w-72 h-72 bg-blue-300/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-4 w-72 h-72 bg-purple-300/20 rounded-full blur-3xl" />
        </div>
        
        {/* Content */}
        <div className="container mx-auto px-4 py-24 md:py-32 relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-200 rounded-full mb-8">
              <Sparkles size={16} className="text-blue-600" />
              <span className="text-sm font-medium text-blue-700">Welcome to the future of blogging</span>
            </div>
            
            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-8 leading-tight tracking-tight">
              Welcome to <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">The Blog Co</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Discover amazing articles about technology, development, design, and everything in between.
            </p>
            
            <Link 
              href="/blog" 
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <span>Explore Blogs</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            {/* Stats */}
            <div className="mt-16 pt-12 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-100 to-blue-50 flex items-center justify-center mb-4">
                    <TrendingUp size={24} className="text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">100+</div>
                  <div className="text-gray-600">Articles</div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-100 to-purple-50 flex items-center justify-center mb-4">
                    <Users size={24} className="text-purple-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">50+</div>
                  <div className="text-gray-600">Writers</div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-indigo-100 to-indigo-50 flex items-center justify-center mb-4">
                    <Sparkles size={24} className="text-indigo-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">1M+</div>
                  <div className="text-gray-600">Readers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Choose <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent ">The Blog Co</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience the best platform for discovering and sharing knowledge
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* card 1 */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quality Content</h3>
              <p className="text-gray-600">
                Carefully curated articles from industry experts and passionate writers.
              </p>
            </div>
            
            {/* card 2 */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Fast Reading</h3>
              <p className="text-gray-600">
                Optimized for quick reading with clean layouts and mobile-friendly design.
              </p>
            </div>
            
            {/* card 3 */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Community Driven</h3>
              <p className="text-gray-600">
                Join thousands of readers and writers in our growing community.
              </p>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <Link 
              href="/blog" 
              className="inline-flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-gray-900 to-gray-600 text-white rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <span>Start Reading Now</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}