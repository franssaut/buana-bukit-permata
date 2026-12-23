import React from 'react';
import { MARKETING_INFO, PARTNER_LINKS } from '../data/propertyData';
import StrategicLocation from '../components/StrategicLocation';
import { ArrowLeft, Home, MessageCircle, Building2, Calculator, ExternalLink } from 'lucide-react';

export default function LokasiBarelangPage({ onOpenModal }) {
  return (
    <div className="pt-20">
      {/* Subpage Hero */}
      <section className="w-full bg-gradient-to-b from-primary to-primary-container text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-on-primary-container flex items-center gap-2">
            <a href="/" className="hover:text-white underline-offset-2 hover:underline inline-flex items-center gap-1">
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              Beranda
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-secondary-fixed font-semibold">Lokasi Tembesi &amp; Simpang Barelang</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight max-w-4xl">
            Lokasi Buana Bukit Permata — Rumah Dekat Simpang Barelang, Tembesi Batam
          </h1>
          <p className="text-sm sm:text-base text-on-primary-container leading-relaxed max-w-3xl">
            Alamat: <strong>{MARKETING_INFO.location}</strong>. Sekitar <strong>1 menit</strong> ke Bundaran Simpang
            Barelang, <strong>2 menit</strong> ke Top 100 Tembesi, Pasar SP Plaza, Universitas Putera Batam, dan RS
            Awal Bros Batu Aji, serta sekitar <strong>5 menit</strong> ke Jembatan Barelang dan Kawasan Industri Batindo
            Mukakuning.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={`${MARKETING_INFO.waLink}?text=${encodeURIComponent('Halo Frans, saya ingin minta share lokasi GPS dan jadwal survey Buana Bukit Permata dekat Simpang Barelang.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed font-bold text-sm shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Minta Shareloc WA ({MARKETING_INFO.phone})</span>
            </a>
            <a
              href="/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-all"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </a>
          </div>
        </div>
      </section>

      {/* Reuse full location & commute section */}
      <StrategicLocation onOpenModal={onOpenModal} showDetailLink={false} />

      {/* Internal & Partner Area Guide Links */}
      <section className="w-full py-12 bg-surface border-t border-surface-variant/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl font-extrabold text-primary">
            Baca Juga Sebelum Memilih Kawasan di Batam
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PARTNER_LINKS.map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-surface-container-low hover:bg-surface-container border border-surface-variant/40 flex items-start justify-between gap-3 transition-colors"
              >
                <div>
                  <span className="font-bold text-sm text-primary block">{link.label}</span>
                  <span className="text-xs text-on-surface-variant mt-1 block">{link.desc}</span>
                </div>
                <ExternalLink className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a href="/tipe-36-72/" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-xs font-bold hover:bg-primary-container transition-colors">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>Detail Tipe 36+(45)/72 &amp; Hook (Mulai Rp 408 Juta)</span>
            </a>
            <a href="/simulasi-cash-bertahap/" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-white text-xs font-bold hover:bg-secondary/90 transition-colors">
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>Simulasi Cash Bertahap 60x</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
