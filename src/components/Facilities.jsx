import React from 'react';
import { IMAGES } from '../data/propertyData';
import { Shield, CheckCircle, Car, Droplets, Landmark, Eye, HeartHandshake } from 'lucide-react';

export default function Facilities({ onOpenModal }) {
  const facilityCards = [
    {
      title: "Gerbang Ruang Bermain Anak (RBA)",
      desc: "Sarana bermain outdoor di dalam perumahan untuk aktivitas motorik dan bermain anak bersama keluarga.",
      badge: "Fasilitas Sudah Terbangun",
      badgeColor: "bg-primary/90",
      image: IMAGES.rbaGate,
      note: "Dokumentasi foto gerbang Ruang Bermain Anak (RBA) Buana Bukit Permata",
    },
    {
      title: "Wahana Bermain & Area Terbuka",
      desc: "Dilengkapi perosotan, ayunan, dan ruang terbuka bagi orang tua mendampingi anak bermain di lingkungan perumahan.",
      badge: "Lingkungan Ramah Anak",
      badgeColor: "bg-secondary/90",
      image: IMAGES.rbaArena,
      note: "Dokumentasi foto area bermain di dalam kawasan perumahan",
    },
  ];

  const clusterFeatures = [
    {
      icon: Shield,
      title: "One Gate System",
      desc: "Satu pintu akses utama dengan pos keamanan untuk membantu pengawasan keluar-masuk kendaraan.",
    },
    {
      icon: Car,
      title: "Jalan Cor Beton Lebar",
      desc: "Lebar jalan lingkungan dirancang untuk memudahkan akses dua kendaraan berpapasan.",
    },
    {
      icon: Droplets,
      title: "Drainase Kontur Bukit",
      desc: "Kontur tanah perbukitan dipadukan dengan saluran drainase lingkungan untuk mengalirkan air hujan.",
    },
    {
      icon: Landmark,
      title: "Dekat Sarana Ibadah",
      desc: "Kemudahan akses tempat ibadah di dalam dan sekitar kawasan Tembesi / Sagulung.",
    },
  ];

  return (
    <section id="fasilitas" className="w-full py-16 lg:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-2">
          <span className="text-xs uppercase tracking-widest text-secondary font-extrabold flex items-center justify-center gap-1.5">
            <HeartHandshake className="w-4 h-4 text-secondary" aria-hidden="true" />
            Kenyamanan Keluarga
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-primary tracking-tight">
            Fasilitas &amp; Ruang Bermain Anak (RBA)
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Buana Bukit Permata menyediakan Ruang Bermain Anak (RBA) di dalam perumahan serta infrastruktur jalan dan
            drainase yang mendukung aktivitas harian keluarga.
          </p>
        </div>

        {/* Real Playground Photos Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {facilityCards.map((card, i) => (
            <div
              key={i}
              className="rounded-3xl overflow-hidden shadow-lg bg-surface-container-lowest border border-surface-variant/40 group flex flex-col transition-all hover:shadow-xl"
            >
              <div
                className="relative aspect-[4/3] overflow-hidden bg-black/5 cursor-pointer"
                onClick={() => onOpenModal && onOpenModal(card.image.src, card.title, card.desc)}
              >
                <img
                  src={card.image.src}
                  width={card.image.width}
                  height={card.image.height}
                  alt={card.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-white text-xs font-bold backdrop-blur-md shadow-sm ${card.badgeColor}`}>
                    {card.badge}
                  </span>
                </div>
                <button
                  type="button"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md flex items-center justify-center text-white transition-colors"
                  aria-label="Perbesar Foto Fasilitas"
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-bold text-lg sm:text-xl text-primary mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <div className="pt-2 border-t border-surface-variant/40 flex items-center gap-2 text-secondary text-xs font-bold">
                  <CheckCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{card.note}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 4 Infrastructure Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {clusterFeatures.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={i}
                className="p-5 rounded-2xl bg-surface-container-low border border-surface-variant/40 flex flex-col gap-2.5 hover:bg-surface-container transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm">
                  <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-base text-primary leading-snug">
                  {feat.title}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
