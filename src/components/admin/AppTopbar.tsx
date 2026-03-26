'use client';

import { Menu, Bell, User, Search } from 'lucide-react';
import Link from 'next/link';
import { Zap } from 'lucide-react';

interface AppTopbarProps {
    onMenuToggle: () => void;
}

export default function AppTopbar({ onMenuToggle }: AppTopbarProps) {
    return (
        <header className="fixed top-0 left-0 right-0 z-40 bg-white shadow-sm flex items-center justify-between px-6" style={{ height: '5rem' }}>
            {/* Kiri: hamburger + logo */}
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuToggle}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                >
                    <Menu className="w-5 h-5 text-gray-600" />
                </button>
                <Link href="/admin/dashboard" className="flex items-center gap-2 no-underline">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                        <Zap className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-xl text-gray-900">SAKAI</span>
                </Link>
            </div>

            {/* Kanan: search, notif, user */}
            <div className="flex items-center gap-2">
                <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer">
                    <Search className="w-5 h-5 text-gray-600" />
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer relative">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer">
                    <User className="w-5 h-5 text-gray-600" />
                </button>
            </div>
        </header>
    );
}