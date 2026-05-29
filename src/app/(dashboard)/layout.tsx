'use client';
import { useState, useEffect } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { BottomNav } from '@/components/layout/BottomNav';
import { usePreferencesStore } from '@/store/preferencesStore';
import { cn } from '@/lib/utils';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { tema } = usePreferencesStore();

  // Apply theme to HTML element
  useEffect(() => {
    const themeMap: Record<string, string> = {
      terang: 'light',
      klasik: 'classic',
      gelap: 'dark',
    };
    document.documentElement.setAttribute('data-theme', themeMap[tema] || 'light');
  }, [tema]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--content-bg)' }}>
      {/* Sidebar */}
      <Sidebar
        mobileOpen={sidebarOpen}
        onMobileClose={() => setSidebarOpen(false)}
        collapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
      />

      {/* Main content */}
      <div
        className={cn(
          'transition-all duration-300',
          sidebarCollapsed ? 'lg:pl-0' : 'lg:pl-[260px]'
        )}
      >
        {/* TopBar */}
        <TopBar
          onMenuClick={() => setSidebarOpen(true)}
          onDesktopMenuClick={() => setSidebarCollapsed(false)}
          sidebarCollapsed={sidebarCollapsed}
        />

        {/* Page Content */}
        <main className="p-0 lg:p-6 pb-20 lg:pb-6 min-h-[calc(100vh-56px)]">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <BottomNav />
    </div>
  );
}
