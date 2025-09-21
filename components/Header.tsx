
import React from 'react';
import { SunIcon, MoonIcon } from './icons';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  return (
    <header className="flex justify-between items-center pt-8">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-[0.3em] uppercase text-white">
        Pocket
      </h1>
      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="text-white hover:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded-full p-1 transition-colors"
      >
        {theme === 'light' ? (
          <MoonIcon className="w-7 h-7 sm:w-8 sm:h-8" />
        ) : (
          <SunIcon className="w-7 h-7 sm:w-8 sm:h-8" />
        )}
      </button>
    </header>
  );
};

export default Header;
