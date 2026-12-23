import React, { useState, useEffect } from 'react';
import { MARKETING_INFO } from '../data/propertyData';
import { Phone, MessageCircle, Menu, X, Home, MapPin, Calculator, Receipt, Building2 } from 'lucide-react';

export default function Navbar({ currentPath = '/' }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: '/', label: 'Beranda', href: '/', icon: Home },
    { id: '/tipe-36-72/', label: 'Tipe 36+/72', href: '/tipe-36-72/', icon: Building2 },
    { id: '/simulasi-cash-bertahap/', label: 'Simulasi 60x', href: '/simulasi-cash-bertahap/', icon: Calculator },
    { id: '/lokasi-tembesi-simpang-barelang/', label: 'Lokasi', href: '/lokasi-tembesi-simpang-barelang/', icon: MapPin },
    { id: 'harga', label: 'Daftar Harga', href: currentPath === '/' ? '#daftar-harga' : '/#daftar-harga', icon: Receipt },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav shadow-[0_4px_20px_rgba(10,77,78,0.08)] py-3'
          : 'bg-surface/90 backdrop-blur-md py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Tagline */}
        <a href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Building2 className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg sm:text-xl text-primary tracking-tight leading-tight group-hover:text-primary-container transition-colors">
              Buana Bukit Permata
            </span>
            <span className="text-[11px] uppercase tracking-wider text-secondary font-bold leading-none">
              Cipta Group • Tembesi Batam
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-1 bg-surface-container/60 p-1 rounded-full border border-surface-variant/40"
        >
          {navLinks.map((link) => {
            const isActive = currentPath === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-high'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Action: Contact WA & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`${MARKETING_INFO.waLink}?text=${encodeURIComponent('Halo Frans, saya ingin konsultasi mengenai Buana Bukit Permata Tembesi.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container hover:bg-secondary hover:text-white font-semibold text-xs sm:text-sm shadow-sm hover:shadow-md transition-all duration-200"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>
              Frans: <strong className="underline underline-offset-2">{MARKETING_INFO.phone}</strong>
            </span>
          </a>

          {/* Mobile WA mini button */}
          <a
            href={MARKETING_INFO.waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="sm:hidden flex items-center justify-center w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container shadow-sm"
            aria-label="Chat WhatsApp Frans Rumah Batam"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-b border-surface-variant shadow-xl">
          <div className="max-w-7xl mx-auto px-4 pt-3 pb-6 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentPath === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{link.label}</span>
                </a>
              );
            })}

            {/* Mobile Contact Quick Card */}
            <div className="pt-3 border-t border-surface-variant/40 mt-3 space-y-2">
              <div className="p-3 bg-surface-container-low rounded-xl">
                <p className="text-xs text-on-surface-variant font-medium">{MARKETING_INFO.brand} (konsultan properti):</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="font-bold text-primary text-sm">{MARKETING_INFO.phone}</span>
                  <a
                    href={MARKETING_INFO.waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 bg-secondary text-white text-xs font-semibold rounded-lg shadow-sm"
                  >
                    Chat WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
