/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface NavbarProps {
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenRules: () => void;
  mode: 'SETUP' | 'PLAY';
}

export const Navbar: React.FC<NavbarProps> = ({
  isMuted,
  onToggleMute,
  onOpenRules,
  mode,
}) => {
  return (
    <header className="w-full bg-slate-950 border-b border-slate-800/80 px-3 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 sm:gap-6 z-30 shrink-0">
      {/* Zone 1: Brand Wordmark */}
      <div className="flex items-center gap-2.5 sm:gap-3.5 whitespace-nowrap shrink-0">
        <img
          src="/favicon.ico?v=2"
          alt="Rush Hour"
          className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl object-cover shadow-md shrink-0"
        />
        <span className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Rush Hour
        </span>
      </div>

      {/* Zone 2: Nav Links (Clean single-line links & mode label) */}
      <nav className="flex items-center gap-4 sm:gap-8 text-xl sm:text-2xl font-medium text-slate-400">
        <button
          onClick={onOpenRules}
          className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Rules
        </button>
        <span className="text-emerald-400 font-semibold whitespace-nowrap shrink-0">
          {mode === 'SETUP' ? 'Board Builder' : 'Play Mode'}
        </span>
      </nav>

      {/* Zone 3: 1 Primary Action (Audio Mute Toggle) */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 text-lg sm:text-2xl font-medium rounded-xl border transition-colors flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 cursor-pointer
            ${
              isMuted
                ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
            }
          `}
        >
          {isMuted ? <VolumeX className="w-5 h-5 sm:w-6 sm:h-6" /> : <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />}
          <span>{isMuted ? 'Muted' : 'Audio On'}</span>
        </button>
      </div>
    </header>
  );
};
