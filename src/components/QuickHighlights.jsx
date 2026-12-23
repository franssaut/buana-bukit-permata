import React from 'react';
import { ShieldCheck, Coins, Trees, Navigation } from 'lucide-react';

export default function QuickHighlights() {
  const highlights = [
    {
      icon: ShieldCheck,
      title: "SHGB & PBG Proyek",
      desc: "Status lahan HGB di atas HPL BP Batam, cek UWTO saat survey",
      color: "text-primary",
    },
    {
      icon: Coins,
      title: "Cash Bertahap 60x",
      desc: "Rp 6.716.667/bln langsung ke pengembang tanpa BI checking",
      color: "text-secondary",
    },
    {
      icon: Trees,
      title: "Ruang Bermain Anak",
      desc: "Area RBA sudah terbangun di dalam perumahan",
      color: "text-primary",
    },
    {
      icon: Navigation,
      title: "1 Menit Simpang Barelang",
      desc: "2 menit ke Top 100 Tembesi & Pasar SP Plaza",
      color: "text-primary",
    },
  ];

  return (
    <section className="w-full bg-surface-container-low border-y border-surface-variant/40 py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-surface-container transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-surface-container-lowest shadow-sm flex items-center justify-center shrink-0">
                  <Icon className={`w-6 h-6 ${item.color}`} aria-hidden="true" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-sm sm:text-base text-primary leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-0.5 leading-tight">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
