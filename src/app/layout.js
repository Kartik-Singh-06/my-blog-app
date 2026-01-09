import Header from '../components/Header';
import './globals.css';

export const metadata = {
  title: 'Blog Listing App',
  description: 'Next.js 14 Server Components Blog',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white">
        <Header />
        <main className="min-h-screen ">{children}</main>
      </body>
    </html>
  );
}
