import { Navigation } from '@features/navigation';
import ForumIcon from '@shared/assets';
import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-gray-900 text-gray-100 border-b border-gray-800">
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <NavLink
          to={'/'}
          className="flex items-center gap-2 text-xl font-semibold hover:text-indigo-400 transition-colors"
        >
          <ForumIcon className={'h-7 w-7'} />
          <span className="hidden sm:block">Forum</span>
        </NavLink>

        <nav className="hidden md:block">
          <Navigation />
        </nav>

        <button
          className="md:hidden inline-flex items-center justify-center p-2 rounded-xl bg-gray-800 border border-gray-700 hover:bg-gray-700 transition"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-gray-900 border-t border-gray-800 px-4 sm:px-6 py-3">
          <Navigation onLinkClick={() => setMenuOpen(false)} />
        </nav>
      )}
    </header>
  );
};
