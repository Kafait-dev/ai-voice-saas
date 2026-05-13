'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { TopNav } from '@/components/layout/top-nav';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const isLandingPage = pathname === '/';

  const getTitle = () => {
    if (pathname.includes('/dashboard')) return 'Dashboard';
    if (pathname.includes('/leads')) return 'Leads Directory';
    if (pathname.includes('/calls')) return 'Call Logs';
    if (pathname.includes('/settings')) return 'Settings';
    return '';
  };

  if (isLandingPage) {
    return <div className="min-h-screen bg-background text-on-surface antialiased">{children}</div>;
  }

  return (
    <div className="flex min-h-screen bg-background text-on-surface antialiased overflow-x-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden md:block fixed inset-y-0 left-0 w-[240px] z-50">
        <Sidebar aria-label="Desktop Navigation" />
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[60] md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[280px] z-[70] md:hidden shadow-2xl"
            >
              <div className="h-full bg-surface-container-low border-r border-border flex flex-col">
                <div className="flex justify-end p-4">
                  <button 
                    onClick={() => setIsSidebarOpen(false)}
                    className="p-2 text-on-surface-variant hover:text-primary transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
                <Sidebar onClose={() => setIsSidebarOpen(false)} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-[240px] relative w-full">
        <TopNav title={getTitle()} onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
