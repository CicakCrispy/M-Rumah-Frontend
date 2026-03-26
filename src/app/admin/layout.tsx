'use client';

import AppSidebar from '@/components/admin/AppSidebar';
import AppTopbar from '@/components/admin/AppTopbar';
import { ErrorBoundary } from '@/components/ui/errorboundary';
import { useState } from 'react';


export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Topbar */}
            <AppTopbar onMenuToggle={() => setSidebarOpen((prev) => !prev)} />

            {/* Overlay mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-30 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <AppSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            {/* Main content */}
            <div className={`pt-20 p-6 min-h-screen transition-all duration-200 ${sidebarOpen ? 'lg:ml-72' : 'lg:ml-0'}`}>
                <ErrorBoundary>
                    {children}
                </ErrorBoundary>
            </div>
        </div>
    );
}