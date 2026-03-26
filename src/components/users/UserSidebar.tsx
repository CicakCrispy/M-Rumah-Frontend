'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    User,
    ShoppingCart,
    FileText,
    Settings,
    HelpCircle,
    X,
} from 'lucide-react';

const menuItems = [
    {
        label: 'HOME',
        items: [
            { label: 'Dashboard', icon: LayoutDashboard, href: '/users/dashboard' },
        ],
    },
    {
        label: 'MY ACCOUNT',
        items: [
            { label: 'Profile', icon: User, href: '/users/profile' },
            { label: 'My Orders', icon: ShoppingCart, href: '/users/orders' },
            { label: 'My Reports', icon: FileText, href: '/users/reports' },
        ],
    },
    {
        label: 'GENERAL',
        items: [
            { label: 'Settings', icon: Settings, href: '/users/settings' },
            { label: 'Help', icon: HelpCircle, href: '/users/help' },
        ],
    },
];

interface UserSidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function UserSidebar({ isOpen, onClose }: UserSidebarProps) {
    const pathname = usePathname();

    return (
            <aside className={`
                fixed top-0 left-0 h-full z-40 bg-white shadow-md
                transition-transform duration-200 w-72
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                lg:top-24 lg:h-[calc(100vh-7rem)]
                rounded-r-xl lg:rounded-xl lg:left-4
            `}>
            <div className="flex items-center justify-between px-6 py-5 lg:hidden">
                <span className="font-bold text-lg text-gray-900">Menu</span>
                <button onClick={onClose}>
                    <X className="w-5 h-5 text-gray-600" />
                </button>
            </div>

            <nav className="px-4 py-4 overflow-y-auto h-full">
                {menuItems.map((group) => (
                    <div key={group.label} className="mb-4">
                        <p className="text-xs font-bold text-gray-400 px-3 mb-2 tracking-widest">
                            {group.label}
                        </p>
                        {group.items.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={onClose}
                                    className={`
                                        flex items-center gap-3 px-4 py-3 rounded-xl mb-1
                                        font-medium text-sm transition-colors no-underline
                                        ${isActive
                                            ? 'text-blue-600 font-bold'
                                            : 'text-gray-600 hover:bg-gray-100'
                                        }
                                    `}
                                >
                                    <Icon className="w-5 h-5 flex-shrink-0" />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>
                ))}
            </nav>
        </aside>
    );
}