import React from 'react';
import { MARKETING_INFO, PARTNER_LINKS } from '../data/propertyData';
import { Phone, MessageCircle, MapPin, Clock, ShieldCheck, CheckCircle2, ArrowUp, Building2, ExternalLink } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-surface-container-low text-on-surface border-t border-surface-variant/40 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Referensi Kawasan & Katalog (Two-way links with asetrumahbatam.web.id) */}
        <div className="mb-12 p-6 rounded-3xl bg-surface-container-lowest border border-surface-variant/40 shadow-sm">
          <h3 className="font-extrabold text-base text-primary mb-3">
            Referensi Kawasan &amp; Katalog Aset Rumah Batam
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PARTNER_LINKS.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-colors border border-surface-variant/40 flex items-start justify-between gap-3 group"
              >
                <div>
                  <span className="font-bold text-sm text-primary group-hover:underline block leading-snug">
                    {link.label}
                  </span>
                  <span className="text-xs text-on-surface-variant mt-1 block leading-relaxed">
                    {link.desc}
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pb-12">
          {/* Column 1: Brand & Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-md">
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg text-primary leading-tight">
                  Buana Bukit Permata
                </span>
                <span className="text-[11px] uppercase tracking-wider text-secondary font-bold">
                  Cipta Group Batam
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Perumahan Blok Ruby di Tembesi, Sagulung, Batam. Dipasarkan oleh <strong>{MARKETING_INFO.brand}</strong>,
              konsultan properti.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-secondary" aria-hidden="true" />
              <span>PT Buana Cipta Propertindo</span>
            </div>
          </div>

          {/* Column 2: Legalitas & Developer */}
          <div className="space-y-3">
            <h3 className="font-extrabold text-base text-primary">
              Pengembang &amp; Legalitas
            </h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Dikembangkan oleh <strong>Cipta Group</strong> (PT Buana Cipta Propertindo). Di Batam, status lahan
              perumahan umumnya berupa HGB di atas HPL BP Batam dengan ketentuan UWTO yang berlaku.
            </p>
            <ul className="space-y-2 text-xs text-on-surface-variant pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>Dokumen SHGB sesuai ketentuan proyek</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>Perizinan PBG / IMB proyek</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>Masa UWTO BP Batam dapat diverifikasi saat kunjungan</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-3">
            <h3 className="font-extrabold text-base text-primary">
              Kontak Pemasaran
            </h3>
            <div className="space-y-2.5 text-xs text-on-surface-variant">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>{MARKETING_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${MARKETING_INFO.phoneRaw}`}
                  className="font-bold text-on-surface hover:text-primary transition-colors"
                >
                  {MARKETING_INFO.phone} ({MARKETING_INFO.brand})
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <a
                  href={MARKETING_INFO.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-secondary hover:underline"
                >
                  WhatsApp {MARKETING_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>{MARKETING_INFO.workingHours}</span>
              </div>
            </div>
          </div>

          {/* Column 4: Real Pages Navigation */}
          <div className="space-y-3">
            <h3 className="font-extrabold text-base text-primary">
              Halaman Proyek
            </h3>
            <ul className="space-y-1.5 text-xs text-on-surface-variant font-medium">
              <li>
                <a href="/" className="hover:text-primary transition-colors">
                  • Beranda Buana Bukit Permata
                </a>
              </li>
              <li>
                <a href="/tipe-36-72/" className="hover:text-primary transition-colors">
                  • Tipe 36+(45)/72 &amp; Varian Hook
                </a>
              </li>
              <li>
                <a href="/simulasi-cash-bertahap/" className="hover:text-primary transition-colors">
                  • Simulasi Cash Bertahap 60x
                </a>
              </li>
              <li>
                <a href="/lokasi-tembesi-simpang-barelang/" className="hover:text-primary transition-colors">
                  • Lokasi Tembesi &amp; Simpang Barelang
                </a>
              </li>
              <li>
                <a href="/#daftar-harga" className="hover:text-primary transition-colors">
                  • Tabel Harga Blok Ruby
                </a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-primary transition-colors">
                  • Pertanyaan Umum (FAQ) &amp; Legalitas
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 border-t border-surface-variant/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
          <p>
            © 2026 Buana Bukit Permata — Dipasarkan oleh {MARKETING_INFO.brand}. Pengembang: Cipta Group Batam.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://maps.google.com/?q=Buana+Bukit+Permata+Batam"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Google Maps
            </a>
            <a href="/simulasi-cash-bertahap/" className="hover:text-primary transition-colors">
              Simulasi 60x
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-primary hover:text-primary-container font-bold"
            >
              <span>Ke Atas</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
