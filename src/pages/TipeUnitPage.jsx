import React from 'react';
import { PRICELIST_UNITS, MARKETING_INFO, IMAGES, formatIDR } from '../data/propertyData';
import UnitSpecs from '../components/UnitSpecs';
import { ArrowLeft, MessageCircle, Home, CheckCircle2, Calculator, MapPin } from 'lucide-react';

export default function TipeUnitPage({ onOpenModal }) {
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
            <span className="text-secondary-fixed font-semibold">Tipe 36+(45)/72 &amp; Hook</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Tipe 36+(45)/72 Standar &amp; Varian Hook — Buana Bukit Permata Blok Ruby
              </h1>
              <p className="text-sm sm:text-base text-on-primary-container leading-relaxed max-w-2xl">
                Pilihan rumah 2 kamar tidur, 1 kamar mandi, dapur dengan meja beton dan sink, serta carport cor beton di
                Tembesi, Sagulung, Batam. Tersedia 3 pilihan ukuran kavling: <strong>LT 72 m²</strong> (Rp 408.000.000),{' '}
                <strong>Hook LT 96 m²</strong> (Rp 506.000.000), dan <strong>Hook LT 115,2 m²</strong> (Rp 534.500.000).
                Semua tipe booking fee <strong>Rp 5.000.000</strong>, jadwal STB <strong>Oktober 2028</strong>.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={`${MARKETING_INFO.waLink}?text=${encodeURIComponent('Halo Frans, saya ingin info ketersediaan kavling Tipe 36+(45)/72 atau Hook di Buana Bukit Permata Blok Ruby.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed font-bold text-sm shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Cek Kavling via WA (Frans)</span>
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

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/20 max-w-sm mx-auto lg:ml-auto aspect-[4/5]">
                <img
                  src={IMAGES.facadeHighlight.src}
                  width={IMAGES.facadeHighlight.width}
                  height={IMAGES.facadeHighlight.height}
                  alt={IMAGES.facadeHighlight.alt}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison of all 3 variants */}
      <section className="w-full py-12 lg:py-16 bg-surface-container-low border-b border-surface-variant/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-primary mb-2">
            Perbandingan Varian Blok Ruby
          </h2>
          <p className="text-sm text-on-surface-variant mb-8 max-w-2xl">
            Seluruh angka mengacu pada daftar harga Blok Ruby periode Oktober 2026 dari PT Buana Cipta Propertindo (Cipta Group).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICELIST_UNITS.map((unit) => (
              <div key={unit.id} className="bg-surface-container-lowest rounded-3xl p-6 border border-surface-variant/40 shadow-sm flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-secondary">{unit.position}</span>
                  <h3 className="text-xl font-extrabold text-primary">{unit.type}</h3>
                  <p className="text-xs text-on-surface-variant">{unit.block}</p>
                  <div className="pt-2 text-2xl font-extrabold text-primary">{formatIDR(unit.price)}</div>
                  <ul className="space-y-1.5 text-xs text-on-surface pt-2">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" /> Luas tanah: <strong>{unit.landArea}</strong></li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" /> Luas bangunan: <strong>{unit.buildingArea}</strong></li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" /> Booking fee: <strong>{formatIDR(unit.bookingFee)}</strong></li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" /> Sisa pokok: <strong>{formatIDR(unit.remainingAfterBooking)}</strong></li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" /> Cash bertahap 60x: <strong>{formatIDR(unit.cashBertahap60x)}/bln</strong></li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" /> Diskon 10% KPR indent: <strong>{formatIDR(unit.discountKpr)}</strong></li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" /> STB: <strong>{unit.stb}</strong></li>
                  </ul>
                </div>

                <a
                  href={`${MARKETING_INFO.waLink}?text=${encodeURIComponent(`Halo Frans, saya berminat pada unit ${unit.type} (${unit.block}) harga ${formatIDR(unit.price)}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-primary text-white text-xs font-bold hover:bg-primary-container transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Tanyakan Unit Ini</span>
                </a>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/simulasi-cash-bertahap/" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-white text-xs font-bold hover:bg-secondary/90 transition-colors">
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>Hitung Simulasi Cash Bertahap 60x</span>
            </a>
            <a href="/lokasi-tembesi-simpang-barelang/" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest text-primary border border-primary/20 text-xs font-bold hover:bg-surface-container transition-colors">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Lihat Lokasi Tembesi &amp; Simpang Barelang</span>
            </a>
          </div>
        </div>
      </section>

      {/* Reuse full material specs section */}
      <UnitSpecs onOpenModal={onOpenModal} showDetailLink={false} />
    </div>
  );
}
