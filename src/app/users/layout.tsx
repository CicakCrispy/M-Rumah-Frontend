'use client';

import { ErrorBoundary } from '@/components/ui/errorboundary';
import UserSidebar from '@/components/users/UserSidebar';
import UserTopbar from '@/components/users/UserTopbar';
import { useState } from 'react';



export default function UserLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-gray-50">
            <UserTopbar onMenuToggle={() => setSidebarOpen((prev) => !prev)} />

            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-30 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <UserSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className={`pt-20 p-6 min-h-screen transition-all duration-200 ${sidebarOpen ? 'lg:ml-72' : 'lg:ml-0'}`}>
                <ErrorBoundary>
                    {children}
                </ErrorBoundary>
            </div>
        </div>
    );
}