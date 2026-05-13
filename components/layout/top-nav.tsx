'use client';

import { Bell, History, Search, Menu } from 'lucide-react';
import Image from 'next/image';

export function TopNav({ title, onMenuClick }: { title?: string; onMenuClick?: () => void }) {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-8 h-14 w-full border-b border-border bg-surface/80 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container"
          aria-label="Toggle Menu"
        >
          <Menu size={20} />
        </button>
        {title && <h2 className="text-lg font-semibold text-primary">{title}</h2>}
      </div>

      <div className="flex-1 max-w-md mx-8 group">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search calls, leads, agents..." 
            className="w-full bg-background border border-border rounded-lg py-1.5 pl-10 pr-4 font-mono-label outline-none focus:border-on-surface-variant transition-all placeholder:text-on-surface-variant"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container">
          <Bell size={20} />
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container">
          <History size={20} />
        </button>
        <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-border overflow-hidden ml-2 cursor-pointer relative group">
          <Image
            src="https://picsum.photos/seed/user/100/100"
            alt="User avatar"
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}
