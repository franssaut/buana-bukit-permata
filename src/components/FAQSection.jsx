import React, { useState } from 'react';
import { MARKETING_INFO, FAQS } from '../data/propertyData';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="w-full py-16 lg:py-24 bg-surface">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold shadow-sm">
            <HelpCircle className="w-4 h-4 text-secondary-fixed-variant" aria-hidden="true" />
            <span>Pertanyaan yang Sering Diajukan (FAQ)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-primary tracking-tight">
            Informasi Seputar Buana Bukit Permata
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Ringkasan harga, cash bertahap 60x, KPR indent, legalitas SHGB/UWTO/BP Batam, lokasi, dan jadwal serah terima.
          </p>
        </div>

        {/* Accordion List (All answers rendered in DOM for SEO/prerender — toggled visually) */}
        <div className="space-y-3.5">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl transition-all duration-200 border ${
                  isOpen
                    ? 'bg-surface-container-lowest border-secondary shadow-md'
                    : 'bg-surface-container-low hover:bg-surface-container-lowest border-surface-variant/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full px-5 py-4 sm:px-6 text-left flex items-center justify-between gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="font-extrabold text-sm sm:text-base text-primary leading-snug">
                    {faq.q}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-secondary text-white'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <div
                  className={`px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-on-surface-variant leading-relaxed border-t border-surface-variant/30 pt-3 ${
                    isOpen ? 'block' : 'hidden'
                  }`}
                >
                  <p>{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Card */}
        <div className="mt-10 p-6 rounded-3xl bg-surface-container-low border border-surface-variant/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="font-extrabold text-base text-primary">
              Masih Memiliki Pertanyaan Lain?
            </h3>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Konsultasikan langsung dengan {MARKETING_INFO.brand} (konsultan properti) untuk cek kavling dan dokumen proyek.
            </p>
          </div>
          <a
            href={`${MARKETING_INFO.waLink}?text=${encodeURIComponent('Halo Frans, saya ingin bertanya lebih lanjut mengenai perumahan Buana Bukit Permata Tembesi.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-white hover:bg-secondary-fixed hover:text-on-secondary-fixed text-xs font-bold shadow-sm transition-all whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Tanya Frans via WA</span>
          </a>
        </div>
      </div>
    </section>
  );
}
