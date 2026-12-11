import React from 'react';
import { AppView } from '../types/game';

interface TopBarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onPrimaryAction: () => void;
  isPlaying: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentView,
  onNavigate,
  onPrimaryAction,
  isPlaying,
}) => {
  const navItems: { view: AppView; label: string }[] = [
    { view: 'LOBBY', label: 'Peta Misi' },
    { view: 'REWARDS', label: 'Toko Hadiah' },
    { view: 'HISTORY', label: 'Rapor Nilai' },
    { view: 'GUIDE', label: 'Panduan' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('LOBBY')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md px-1"
        >
          Petualangan Bahasa
        </button>

        {/* Zone 2: Concise single-line Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => {
            const active = currentView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
                  active
                    ? 'text-blue-600 font-semibold border-b-2 border-blue-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:translate-y-px rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            {isPlaying ? 'Keluar Misi' : 'Main Kilat'}
          </button>
        </div>
      </div>

      {/* Mobile compact secondary nav row kept minimal under sticky cap */}
      <div className="md:hidden border-t border-slate-100 bg-white px-4 py-1.5 flex items-center justify-between gap-2 overflow-x-auto">
        {navItems.map((item) => {
          const active = currentView === item.view;
          return (
            <button
              key={item.view}
              type="button"
              onClick={() => onNavigate(item.view)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                active ? 'bg-blue-50 text-blue-700' : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
};
