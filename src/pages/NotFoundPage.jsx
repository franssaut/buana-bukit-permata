import React from 'react';
import { MARKETING_INFO } from '../data/propertyData';
import { Home, MessageCircle, Calculator, MapPin, Building2 } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="pt-32 pb-24 min-h-[75vh] flex items-center bg-surface">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-extrabold uppercase tracking-widest">
          Error 404
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-primary tracking-tight">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Maaf, tautan yang Anda buka tidak tersedia atau sudah dipindahkan. Anda dapat kembali ke beranda{' '}
          <strong>Buana Bukit Permata</strong> atau langsung menghubungi{' '}
          <strong>{MARKETING_INFO.brand}</strong> melalui WhatsApp.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white hover:bg-primary-container font-bold text-sm shadow-md transition-all"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </a>
          <a
            href={`${MARKETING_INFO.waLink}?text=${encodeURIComponent('Halo Frans, saya mencari informasi unit Buana Bukit Permata Tembesi.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm shadow-md transition-all"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp Frans ({MARKETING_INFO.phone})</span>
          </a>
        </div>

        <div className="pt-6 border-t border-surface-variant/40 flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-primary">
          <a href="/tipe-36-72/" className="inline-flex items-center gap-1 hover:underline">
            <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
            Tipe 36+(45)/72 &amp; Hook
          </a>
          <a href="/simulasi-cash-bertahap/" className="inline-flex items-center gap-1 hover:underline">
            <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
            Simulasi Cash Bertahap 60x
          </a>
          <a href="/lokasi-tembesi-simpang-barelang/" className="inline-flex items-center gap-1 hover:underline">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            Lokasi Simpang Barelang
          </a>
        </div>
      </div>
    </section>
  );
}
