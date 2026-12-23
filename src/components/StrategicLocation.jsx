import React from 'react';
import { COMMUTE_DESTINATIONS, MARKETING_INFO, IMAGES } from '../data/propertyData';
import SpecIcon from './SpecIcon';
import { MapPin, Navigation, ExternalLink, CheckCircle2, Eye, Compass, ArrowRight } from 'lucide-react';

export default function StrategicLocation({ onOpenModal, showDetailLink = true }) {
  return (
    <section id="lokasi-akses" className="w-full py-16 lg:py-24 bg-surface-container-low relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-secondary font-extrabold flex items-center gap-1.5 mb-1">
              <Compass className="w-4 h-4 text-secondary" aria-hidden="true" />
              Akses Tembesi — Sagulung — Barelang
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-primary tracking-tight">
              Estimasi Waktu Tempuh 1 — 5 Menit
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant mt-2 max-w-xl leading-relaxed">
              Terletak di antara Jl. Trans Barelang dan Jl. Letjen Suprapto, Tembesi, Sagulung, Batam 29439. Sekitar 1
              menit ke Simpang Barelang, 2 menit ke Top 100 Tembesi dan Pasar SP Plaza.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-lowest text-primary text-xs sm:text-sm font-bold shadow-sm border border-surface-variant/40">
              <Navigation className="w-4 h-4 text-secondary" aria-hidden="true" />
              Jl. Trans Barelang / Jl. Letjen Suprapto
            </span>
          </div>
        </div>

        {/* 6 Commute Destination Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-12">
          {COMMUTE_DESTINATIONS.map((dest, i) => (
            <div
              key={i}
              className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center group border border-surface-variant/40 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary-container/25 flex items-center justify-center text-secondary mb-3 group-hover:scale-110 transition-transform">
                <SpecIcon name={dest.icon} className="w-7 h-7" />
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-white text-[10px] font-bold mb-1.5 ${dest.badgeColor}`}>
                {dest.time}
              </span>
              <h3 className="font-bold text-xs sm:text-sm text-primary leading-tight">
                {dest.name}
              </h3>
              <p className="text-[11px] text-on-surface-variant mt-1 leading-snug">
                {dest.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Map & Strategic Value Card */}
        <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 lg:p-10 shadow-lg border border-surface-variant/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Denah Lokasi Visual Poster */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-base sm:text-lg text-primary flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-secondary" aria-hidden="true" />
                  Skema Denah Lokasi &amp; Akses Jalan
                </span>
                <span className="text-xs text-on-surface-variant font-medium">
                  Tembesi, Sagulung, Batam 29439
                </span>
              </div>

              {/* Visual Map with Click to Zoom */}
              <div
                onClick={() =>
                  onOpenModal &&
                  onOpenModal(
                    IMAGES.denahLokasi.src,
                    'Denah Lokasi Buana Bukit Permata',
                    'Akses jalan antara Jl. Letjen Suprapto, SP Plaza, Top 100 Tembesi, Univ. Putera Batam & Bundaran Simpang Barelang.'
                  )
                }
                className="w-full rounded-2xl overflow-hidden shadow-inner relative group cursor-pointer border border-surface-variant/60"
              >
                <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-surface-container">
                  <img
                    src={IMAGES.denahLokasi.src}
                    width={IMAGES.denahLokasi.width}
                    height={IMAGES.denahLokasi.height}
                    alt={IMAGES.denahLokasi.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/0 transition-colors" />

                  {/* Pin Indicator Badge */}
                  <div className="absolute bottom-4 left-4 bg-surface-container-lowest/95 backdrop-blur-md px-3.5 py-1.5 rounded-xl shadow-md flex items-center gap-2 border border-surface-variant/40">
                    <span className="w-2.5 h-2.5 rounded-full bg-error animate-ping" />
                    <span className="text-xs font-bold text-primary">
                      Lokasi Proyek: Buana Bukit Permata
                    </span>
                  </div>

                  <button
                    type="button"
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md flex items-center justify-center text-white transition-colors"
                    aria-label="Perbesar Denah Lokasi"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-on-surface-variant italic">
                *Estimasi waktu tempuh dengan kendaraan pribadi pada kondisi lalu lintas normal dari titik Kompleks Buana Bukit Permata.
              </p>
            </div>

            {/* Right: Proximity Details */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-variant/40 space-y-2">
                <h3 className="font-bold text-base sm:text-lg text-primary">
                  Akses Harian ke Fasilitas Umum
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  Koridor Tembesi — Batu Aji — Sagulung terhubung langsung dengan jalan utama Trans Barelang dan Jl.
                  Letjen Suprapto menuju kawasan industri, pendidikan, belanja, dan rumah sakit.
                </p>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-on-surface">
                <li className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface-container-low transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
                  <span>
                    <strong>1 Menit</strong> ke Bundaran Simpang Barelang
                  </span>
                </li>
                <li className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface-container-low transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
                  <span>
                    <strong>5 Menit</strong> ke Kawasan Industri Batindo Mukakuning
                  </span>
                </li>
                <li className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface-container-low transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
                  <span>
                    <strong>7 Menit</strong> ke Mall Panbil &amp; Hotel Best Western
                  </span>
                </li>
                <li className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface-container-low transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
                  <span>
                    <strong>Dekat</strong> sekolah negeri &amp; swasta di area Tembesi / Batu Aji
                  </span>
                </li>
              </ul>

              {/* Direct Maps Action */}
              <div className="pt-2 flex flex-wrap gap-2.5">
                <a
                  href="https://maps.google.com/?q=Buana+Bukit+Permata+Batam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-xs font-bold hover:bg-primary-container transition-all shadow-sm"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Petunjuk Arah Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                {showDetailLink && (
                  <a
                    href="/lokasi-tembesi-simpang-barelang/"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container-lowest text-primary text-xs font-bold border border-primary/20 hover:bg-primary hover:text-white transition-all"
                  >
                    <span>Panduan Lokasi</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={`${MARKETING_INFO.waLink}?text=${encodeURIComponent('Halo Frans, saya ingin dibagikan share lokasi GPS Buana Bukit Permata.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-surface-container text-primary text-xs font-bold hover:bg-surface-container-high transition-all border border-surface-variant/40"
                >
                  <span>Minta Shareloc WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
