import { MoonIcon, SunIcon } from '@heroicons/react/24/outline';
import React from 'react';

interface ThemesButtonProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const ThemesButton: React.FC<ThemesButtonProps> = ({ theme, toggleTheme }) => (
  <button
    id="btnTheme"
    type="button"
  aria-pressed={theme === 'dark' ? true : false}
    className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring transition"
    onClick={toggleTheme}
    onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleTheme(); } }}
    data-testid="themes-button"
  >
    <span className="icon w-6 h-6" aria-hidden="true">
      {theme === 'dark' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
    </span>
    <span>Themes</span>
  </button>
);
