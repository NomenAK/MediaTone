import React from 'react';
import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-gray-900 text-white shadow-md">
      <nav className="container mx-auto flex items-center justify-between p-4">
        <div className="text-2xl font-bold">
          <Link href="/">MediaTone</Link>
        </div>
        <ul className="flex space-x-6">
          <li><Link href="/portfolio" className="hover:text-cyan-400">Portfolio</Link></li>
          <li><Link href="/blog" className="hover:text-cyan-400">Blog</Link></li>
          <li><Link href="/catalog" className="hover:text-cyan-400">Catalog</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
