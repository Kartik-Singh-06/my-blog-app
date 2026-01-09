import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 shadow-md border-b md:max-w-7xl sm:max-w-3xl mx-auto rounded-2xl">
      <nav className="container mx-auto p-6 flex justify-between items-center">
        <Link href="/" className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent ">
          The Blog Co
        </Link>
        <Link href="/blog" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          View All Blogs
        </Link>
      </nav>
    </header>
  );
}
