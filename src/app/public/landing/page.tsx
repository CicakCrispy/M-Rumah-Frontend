'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Check, Zap, Palette, BookOpen, Layout, Star, Moon, ShoppingCart, Globe, Eye } from 'lucide-react';

const LandingPage = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen((prev) => !prev);
    const closeMenu = () => setMenuOpen(false);

    const features = [
        { icon: <Zap className="w-6 h-6" />, color: 'bg-yellow-100 text-yellow-600', title: 'Easy to Use', desc: 'Posuere morbi leo urna molestie at elementum.' },
        { icon: <Palette className="w-6 h-6" />, color: 'bg-cyan-100 text-cyan-600', title: 'Fresh Design', desc: 'Semper risus in hendrerit gravida rutrum.' },
        { icon: <BookOpen className="w-6 h-6" />, color: 'bg-indigo-100 text-indigo-600', title: 'Well Documented', desc: 'Non arcu risus quis varius quam quisque.' },
        { icon: <Layout className="w-6 h-6" />, color: 'bg-slate-100 text-slate-600', title: 'Responsive Layout', desc: 'Nulla malesuada pellentesque elit eget.' },
        { icon: <Star className="w-6 h-6" />, color: 'bg-orange-100 text-orange-600', title: 'Clean Code', desc: 'Condimentum lacinia quis vel eros donec.' },
        { icon: <Moon className="w-6 h-6" />, color: 'bg-pink-100 text-pink-600', title: 'Dark Mode', desc: 'Convallis tellus id interdum velit laoreet.' },
        { icon: <ShoppingCart className="w-6 h-6" />, color: 'bg-teal-100 text-teal-600', title: 'Ready to Use', desc: 'Mauris sit amet massa vitae tortor.' },
        { icon: <Globe className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600', title: 'Modern Practices', desc: 'Elementum nibh tellus molestie nunc non.' },
        { icon: <Eye className="w-6 h-6" />, color: 'bg-purple-100 text-purple-600', title: 'Privacy', desc: 'Neque egestas congue quisque egestas.' },
    ];

    const pricing = [
        { plan: 'Free', price: '$0', label: 'Get Started', features: ['Responsive Layout', 'Unlimited Push Messages', '50 Support Tickets', 'Free Shipping'] },
        { plan: 'Startup', price: '$1', label: 'Try Free', features: ['Responsive Layout', 'Unlimited Push Messages', '50 Support Tickets', 'Free Shipping'] },
        { plan: 'Enterprise', price: '$999', label: 'Get a Quote', features: ['Responsive Layout', 'Unlimited Push Messages', '50 Support Tickets', 'Free Shipping'] },
    ];

    return (
        <div className="min-h-screen bg-white">

            {/* ── NAVBAR ── */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm" style={{ height: '5rem' }}>
                <div className="flex items-center justify-between h-full px-6 max-w-7xl mx-auto">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 text-gray-900 font-bold text-2xl no-underline">
                        <div className="w-9 h-9 bg-blue-500 rounded-lg flex items-center justify-center">
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                        SAKAI
                    </Link>

                    {/* Desktop nav */}
                    <div className="hidden lg:flex items-center gap-8">
                        <ul className="flex items-center gap-6 list-none m-0 p-0">
                            {['home', 'features', 'highlights', 'pricing'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item}`} className="text-gray-600 hover:text-blue-500 font-medium capitalize transition-colors no-underline">
                                        {item.charAt(0).toUpperCase() + item.slice(1)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className="flex items-center gap-3">
                            <Link href="/public/auth?mode=register" className="bg-blue-500 text-white font-medium px-4 py-2 rounded-full hover:bg-blue-600 transition-colors no-underline">
                                Register
                            </Link>
                        </div>
                    </div>

                    {/* Hamburger */}
                    <button className="lg:hidden text-gray-600 cursor-pointer" onClick={toggleMenu}>
                        <Menu className="w-7 h-7" />
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            {menuOpen && (
                <>
                    <div className="fixed inset-0 bg-black/40 z-40" onClick={closeMenu} />
                    <div className="fixed top-0 left-0 h-full w-72 bg-white z-50 p-6 shadow-xl">
                        <div className="flex items-center justify-between mb-6">
                            <span className="font-bold text-xl text-gray-900">SAKAI</span>
                            <button onClick={closeMenu}><X className="w-6 h-6 text-gray-600" /></button>
                        </div>
                        <ul className="list-none p-0 m-0 flex flex-col gap-1">
                            {['home', 'features', 'highlights', 'pricing'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item}`} onClick={closeMenu} className="block px-4 py-3 text-gray-700 font-medium capitalize rounded-lg hover:bg-gray-50 no-underline border-b border-gray-100">
                                        {item.charAt(0).toUpperCase() + item.slice(1)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className="flex flex-col gap-2 mt-6">
                            <Link href="/public/auth?mode=register" onClick={closeMenu} className="text-center bg-blue-500 text-white font-medium px-4 py-2 rounded-full hover:bg-blue-600 transition-colors no-underline">
                                Register
                            </Link>
                        </div>
                    </div>
                </>
            )}

            {/* ── HERO ── */}
            <section id="home" className="pt-20" style={{
                background: 'linear-gradient(0deg, rgba(255,255,255,0.2), rgba(255,255,255,0.2)), radial-gradient(77% 257% at 77% 58%, #EEEFAF 0%, #C3E3FA 100%)',
                clipPath: 'ellipse(150% 87% at 93% 13%)',
                paddingBottom: '5rem'
            }}>
                <div className="max-w-7xl mx-auto px-6 pt-12">
                    <div className="max-w-2xl">
                        <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-4">
                            <span className="font-light block">Eu sem integer</span>
                            eget magna fermentum
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed mb-8">
                            Sed blandit libero volutpat sed cras. Fames ac turpis egestas integer. Placerat in egestas erat imperdiet.
                        </p>
                        <Link href="/register" className="inline-block bg-blue-500 text-white text-lg font-medium px-6 py-3 rounded-full hover:bg-blue-600 transition-colors no-underline">
                            Get Started
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── FEATURES ── */}
            <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-2">Marvelous Features</h2>
                    <p className="text-gray-500 text-lg">Placerat in egestas erat imperdiet sed euismod.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {features.map((f, i) => (
                        <div key={i} className="border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow bg-white">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${f.color}`}>
                                {f.icon}
                            </div>
                            <h5 className="font-bold text-gray-900 mb-1">{f.title}</h5>
                            <p className="text-gray-500 text-sm">{f.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Testimonial */}
                <div className="mt-16 rounded-2xl p-8 text-center" style={{ background: 'linear-gradient(0deg, rgba(255,255,255,0.6), rgba(255,255,255,0.6)), radial-gradient(77% 257% at 77% 58%, #EFE1AF 0%, #C3DCFA 100%)' }}>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">Joséphine Miller</h3>
                    <p className="text-gray-500 mb-4">Peak Interactive</p>
                    <p className="text-gray-700 text-lg max-w-2xl mx-auto leading-relaxed italic">
                        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident."
                    </p>
                </div>
            </section>

            {/* ── HIGHLIGHTS ── */}
            <section id="highlights" className="py-20 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-2">Powerful Everywhere</h2>
                    <p className="text-gray-500 text-lg">Amet consectetur adipiscing elit.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                    <div className="bg-purple-100 rounded-xl h-64 flex items-center justify-center">
                        <div className="text-purple-300 text-6xl">📱</div>
                    </div>
                    <div className="lg:text-right">
                        <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4 ml-auto">
                            <span className="text-2xl">📱</span>
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-3">Congue Quisque Egestas</h2>
                        <p className="text-gray-600 leading-relaxed">Lectus arcu bibendum at varius vel pharetra vel turpis nunc. Eget aliquet nibh praesent tristique magna sit amet purus gravida.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mb-4">
                            <span className="text-2xl">🖥️</span>
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-3">Celerisque Eu Ultrices</h2>
                        <p className="text-gray-600 leading-relaxed">Adipiscing commodo elit at imperdiet dui. Viverra nibh cras pulvinar mattis nunc sed blandit libero. Mauris pharetra et ultrices neque ornare.</p>
                    </div>
                    <div className="bg-yellow-100 rounded-xl h-64 flex items-center justify-center">
                        <div className="text-yellow-300 text-6xl">🖥️</div>
                    </div>
                </div>
            </section>

            {/* ── PRICING ── */}
            <section id="pricing" className="py-20 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-2">Matchless Pricing</h2>
                    <p className="text-gray-500 text-lg">Amet consectetur adipiscing elit.</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {pricing.map((tier, i) => (
                        <div key={i} className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 transition-colors cursor-pointer">
                            <h3 className="text-xl font-bold text-gray-900 text-center mb-6">{tier.plan}</h3>
                            <div className="text-center mb-6">
                                <span className="text-5xl font-bold text-gray-900">{tier.price}</span>
                                <span className="text-gray-500 ml-1">/ month</span>
                            </div>
                            <Link href="/register" className="block text-center bg-blue-500 text-white font-medium py-2 rounded-full hover:bg-blue-600 transition-colors no-underline mb-6">
                                {tier.label}
                            </Link>
                            <hr className="border-gray-100 mb-4" />
                            <ul className="list-none p-0 m-0 flex flex-col gap-2">
                                {tier.features.map((item) => (
                                    <li key={item} className="flex items-center gap-2 text-gray-600">
                                        <Check className="w-4 h-4 text-cyan-500 shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer className="border-t border-gray-100 py-12 px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 font-bold text-xl text-gray-900 mb-3">
                            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                                <Zap className="w-4 h-4 text-white" />
                            </div>
                            SAKAI
                        </div>
                    </div>
                    {[
                        { title: 'Company', links: ['About Us', 'News', 'Investor Relations', 'Careers', 'Media Kit'] },
                        { title: 'Resources', links: ['Get Started', 'Learn', 'Case Studies'] },
                        { title: 'Community', links: ['Discord', 'Events', 'FAQ', 'Blog'] },
                        { title: 'Legal', links: ['Brand Policy', 'Privacy Policy', 'Terms of Service'] },
                    ].map((col) => (
                        <div key={col.title}>
                            <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-3">{col.title}</h4>
                            {col.links.map((link) => (
                                <a key={link} href="#" className="block text-gray-500 hover:text-blue-500 text-sm mb-2 no-underline transition-colors">{link}</a>
                            ))}
                        </div>
                    ))}
                </div>
            </footer>

        </div>
    );
};

export default LandingPage;