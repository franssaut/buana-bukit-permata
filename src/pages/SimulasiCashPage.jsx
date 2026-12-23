import React from 'react';
import { PRICELIST_UNITS, PROMO_DETAILS, MARKETING_INFO, formatIDR } from '../data/propertyData';
import KprCalculator from '../components/KprCalculator';
import { ArrowLeft, Home, MessageCircle, CheckCircle2, Building2, MapPin, ShieldCheck } from 'lucide-react';

export default function SimulasiCashPage() {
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
            <span className="text-secondary-fixed font-semibold">Simulasi Cash Bertahap 60x</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight max-w-4xl">
            Simulasi Rumah Tembesi Batam Cash Bertahap 60x — Buana Bukit Permata
          </h1>
          <p className="text-sm sm:text-base text-on-primary-container leading-relaxed max-w-3xl">
            Hitung cicilan flat langsung ke pengembang hingga 60 bulan (5 tahun) tanpa BI checking. Untuk Tipe
            36+(45)/72 Standar harga <strong>Rp 408.000.000</strong>, booking fee <strong>Rp 5.000.000</strong>, sisa{' '}
            <strong>Rp 403.000.000</strong> dicicil <strong>Rp 6.716.667/bulan</strong> selama 60x. Jadwal STB{' '}
            <strong>Oktober 2028</strong>.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={`${MARKETING_INFO.waLink}?text=${encodeURIComponent('Halo Frans, saya ingin simulasi cash bertahap 60x Buana Bukit Permata Tembesi.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed font-bold text-sm shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Konsultasi via WA ({MARKETING_INFO.phone})</span>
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

      {/* Interactive Calculator (defaults to Cash Bertahap 60x) */}
      <KprCalculator defaultMode="cash_bertahap" showDetailLink={false} />

      {/* Breakdown Table & Ketentuan */}
      <section className="w-full py-12 lg:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-md border border-surface-variant/40">
            <h2 className="text-xl sm:text-2xl font-extrabold text-primary mb-2">
              Rincian Angsuran Cash Bertahap 60x &amp; KPR Indent (Blok Ruby)
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant mb-6">
              Booking fee semua tipe Rp 5.000.000. Perhitungan cash bertahap 60x = (Harga Jual − Booking Fee) ÷ 60 bulan.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-surface-container text-primary font-bold border-b border-surface-variant">
                    <th className="p-3 whitespace-nowrap">Tipe &amp; Blok</th>
                    <th className="p-3 whitespace-nowrap">Harga Jual</th>
                    <th className="p-3 whitespace-nowrap">Booking Fee</th>
                    <th className="p-3 whitespace-nowrap">Sisa Pokok</th>
                    <th className="p-3 whitespace-nowrap bg-secondary-container/40 text-secondary-fixed-variant">Cash Bertahap 60x</th>
                    <th className="p-3 whitespace-nowrap">Diskon 10% KPR</th>
                    <th className="p-3 whitespace-nowrap">KPR 15 Thn (7,5%)*</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-variant/40">
                  {PRICELIST_UNITS.map((u) => (
                    <tr key={u.id} className="hover:bg-surface-container-low">
                      <td className="p-3 font-bold text-primary whitespace-nowrap">{u.type}<div className="text-[11px] font-normal text-on-surface-variant">{u.block}</div></td>
                      <td className="p-3 font-bold whitespace-nowrap">{formatIDR(u.price)}</td>
                      <td className="p-3 whitespace-nowrap">{formatIDR(u.bookingFee)}</td>
                      <td className="p-3 whitespace-nowrap">{formatIDR(u.remainingAfterBooking)}</td>
                      <td className="p-3 font-extrabold text-secondary bg-secondary-container/20 whitespace-nowrap">{formatIDR(u.cashBertahap60x)}/bln</td>
                      <td className="p-3 text-secondary font-semibold whitespace-nowrap">{formatIDR(u.discountKpr)}</td>
                      <td className="p-3 font-bold text-primary whitespace-nowrap">{formatIDR(u.kprInstallments.year15)}/bln</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-on-surface-variant mt-3">
              *Ilustrasi KPR 15 tahun dengan bunga simulasi 7,5% per tahun; suku bunga aktual mengikuti ketentuan bank pemberi KPR.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-container-low rounded-3xl p-6 border border-surface-variant/40 space-y-3">
              <h3 className="font-extrabold text-base text-primary">Catatan Skema Cash Bertahap</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-on-surface">
                {PROMO_DETAILS.cashBertahapPromos.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface-container-low rounded-3xl p-6 border border-surface-variant/40 space-y-3">
              <h3 className="font-extrabold text-base text-primary">Ketentuan Pembayaran</h3>
              <ul className="space-y-2 text-xs text-on-surface-variant leading-relaxed">
                {PROMO_DETAILS.paymentTerms.slice(0, 5).map((term, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a href="/tipe-36-72/" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-xs font-bold hover:bg-primary-container transition-colors">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>Lihat Spesifikasi Tipe 36+(45)/72 &amp; Hook</span>
            </a>
            <a href="/lokasi-tembesi-simpang-barelang/" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest text-primary border border-primary/20 text-xs font-bold hover:bg-surface-container transition-colors">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Lihat Lokasi Tembesi &amp; Simpang Barelang</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
