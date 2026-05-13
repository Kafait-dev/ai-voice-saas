'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Phone, Settings, LifeBuoy, UserCircle, Mic2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/leads', label: 'Leads', icon: Users },
  { href: '/calls', label: 'Calls', icon: Phone },
  { href: '/settings', label: 'Settings', icon: Settings },
];

const footerItems = [
  { href: '/support', label: 'Support', icon: LifeBuoy },
  { href: '/account', label: 'Account', icon: UserCircle },
];

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col p-4 bg-surface-container-low w-[240px] h-full border-r border-border z-50">
      <div className="mb-8 px-4 py-2">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-background">
            <Mic2 size={18} />
          </div>
          <h1 className="text-xl font-semibold text-primary tracking-tight">VoiceOS</h1>
        </div>
        <p className="font-mono-label text-on-surface-variant uppercase">AI Voice Agents</p>
      </div>

      <div className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 ease-in-out group relative",
                isActive 
                  ? "bg-secondary-container text-primary font-medium" 
                  : "text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface"
              )}
            >
              <item.icon size={20} className={cn(isActive ? "text-primary" : "text-on-surface-variant group-hover:text-on-surface")} />
              <span className="font-mono-label">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute left-0 w-1 h-3/5 bg-primary rounded-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </Link>
          );
        })}
      </div>

      <div className="mt-auto space-y-1 pt-4 border-t border-border">
        {footerItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:bg-surface-container-highest transition-colors rounded-lg group"
          >
            <item.icon size={20} className="text-on-surface-variant group-hover:text-on-surface" />
            <span className="font-mono-label">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
