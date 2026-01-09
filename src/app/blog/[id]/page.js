import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, Clock, ArrowLeft, User } from 'lucide-react';

async function fetchPost(id) {
  const res = await fetch(
    `https://api.slingacademy.com/v1/sample-data/blog-posts/${id}`
  );
  if (!res.ok) throw new Error('Post not found');
  return res.json();
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function calculateReadingTime(text) {
  const wordsPerMinute = 200;
  const words = text?.split(/\s+/).length || 0;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}
export default async function BlogPost({ params }) {
  let post = null;

  try {
    const { id } = await params;
    const data = await fetchPost(id);
    post = data.blog;
    // console.log("Fetched post:", post);
  } catch (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="space-y-3">
            <div className="w-20 h-20 mx-auto rounded-full bg-red-100 flex items-center justify-center">
              <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Post Not Found</h1>
            <p className="text-gray-600">
              The blog post you're looking for doesn't exist or has been removed.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <ArrowLeft size={20} />
            Back to All Posts
          </Link>
        </div>
      </div>
    );
  }

  const readingTime = calculateReadingTime(post.content_text);
  const formattedDate = formatDate(post.created_at);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="relative overflow-hidden my-2">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10" />
        <div className="container mx-auto px-4 py-10 relative">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
                {post.category || 'Technology'}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-3xl leading-relaxed">
              {post.description}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-gray-600 text-sm">
              <div className="flex items-center gap-2">
                <User size={18} className="text-gray-400" />
                <span className="font-medium">Jim Carrey</span>
              </div>

              <div className="flex items-center gap-2">
                <CalendarDays size={18} className="text-gray-400" />
                <span>{formattedDate}</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock size={18} className="text-gray-400" />
                <span>{readingTime} min read</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="container mx-auto px-4 mb-12">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={post.photo_url}
              alt={post.title}
              width={1200}
              height={600}
              className="w-full h-[400px] md:h-[500px] object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 pb-20">
        <div className="max-w-3xl mx-auto">
          {post.content_html ? (
            <div
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: post.content_html }}
            />
          ) : null}
          
          <style dangerouslySetInnerHTML={{ __html: `
            .blog-content {
              color: #1f2937;
              line-height: 1.75;
            }
            
            .blog-content h1,
            .blog-content h2,
            .blog-content h3,
            .blog-content h4,
            .blog-content h5,
            .blog-content h6 {
              font-weight: 700;
              color: #111827;
              margin-top: 2rem;
              margin-bottom: 1rem;
            }
            
            .blog-content h1 {
              font-size: 2rem;
              line-height: 2.5rem;
            }
            
            .blog-content h2 {
              font-size: 1.75rem;
              line-height: 2.25rem;
            }
            
            .blog-content h3 {
              font-size: 1.5rem;
              line-height: 2rem;
            }
            
            .blog-content p {
              font-size: 1.125rem;
              color: #374151;
              margin-bottom: 1.5rem;
              line-height: 1.875;
            }
            
            .blog-content a {
              color: #2563eb;
              text-decoration: none;
            }
            
            .blog-content a:hover {
              text-decoration: underline;
            }
            
            .blog-content strong,
            .blog-content b {
              font-weight: 600;
              color: #111827;
            }
            
            .blog-content ul,
            .blog-content ol {
              margin: 1.5rem 0;
              padding-left: 1.5rem;
            }
            
            .blog-content li {
              margin: 0.5rem 0;
              color: #374151;
            }
            
            .blog-content img {
              border-radius: 0.5rem;
              box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
              margin: 2rem 0;
            }
          ` }} />
          
          {/* Author */}
          <div className="mt-16 p-6 bg-gradient-to-r from-gray-50 to-white rounded-2xl border border-gray-200">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl">
                JC
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">
                  Jim Carrey
                </h3>
                <p className="text-gray-600 mt-1">
                  Senior Developer & Writer passionate about creating amazing web experiences.
                </p>
              </div>
            </div>
          </div>

          {/* Back Button */}
          <div className="mt-12 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-medium shadow-lg hover:shadow-xl"
            >
              <ArrowLeft size={20} />
              Explore More Articles
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}