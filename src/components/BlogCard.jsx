import Link from 'next/link';
import Image from 'next/image';
import { CalendarDays, Clock, ArrowRight } from 'lucide-react';

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

function calculateReadingTime(text) {
  const wordsPerMinute = 200;
  const words = text?.split(/\s+/).length || 0;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export default function BlogCard({ post }) {
  const readingTime = calculateReadingTime(post.content_text);
  const formattedDate = formatDate(post.created_at);
  // console.log('Rendering BlogCard for post:', post);
  return (
    <Link 
      href={`/blog/${post.id}`} 
      className="group block h-full"
    >
      <div className="h-full bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-blue-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
        {/* Image Container */}
        <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
          <Image 
            src={post.photo_url} 
            alt={post.title}
            fill 
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-blue-700 text-xs font-semibold rounded-full">
              {post.category || "General"}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-1">
            <div className="flex items-center gap-1.5">
              <CalendarDays size={14} className='mb-1' />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={14} />
              <span>{readingTime} min read</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {post.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed">
            {post.description}
          </p>
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                {"AC"}
              </div>
              <span className="text-sm font-medium text-gray-700">
                {`Author`}
              </span>
            </div>
            <div className="flex items-center gap-2 text-blue-600 font-medium text-sm group-hover:gap-3 transition-all">
              <span>Read more</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}