import { SITE_URL, MARKETING_INFO, PRICELIST_UNITS, FAQS } from "./propertyData.js";

export const OG_IMAGE_URL = `${SITE_URL}/images/og-buana-bukit-permata.jpg`;

export const ROUTE_META = {
  "/": {
    path: "/",
    title: "Buana Bukit Permata Tembesi Batam | Rumah Tipe 36+(45) Cipta Group",
    description:
      "Perumahan Buana Bukit Permata Blok Ruby, Tembesi Batam oleh Cipta Group. Tipe 36+(45)/72 mulai Rp408 juta, booking Rp5 juta, cash bertahap 60x Rp6.716.667/bulan, KPR indent diskon 10%, STB Oktober 2028. Dipasarkan oleh Frans Rumah Batam, WA 0823-9105-9216.",
    keywords:
      "Buana Bukit Permata, Buana Bukit Permata Batam, rumah Tembesi Batam, rumah Batu Aji Batam 400 jutaan cash bertahap, Cipta Group Batam, tipe 36 72 Batam, cash bertahap 60x Batam, rumah dekat Simpang Barelang, Frans Rumah Batam",
    canonical: `${SITE_URL}/`,
    ogTitle: "Buana Bukit Permata Tembesi Batam | Mulai Rp408 Juta, Cash Bertahap 60x",
    ogDescription:
      "Blok Ruby Tipe 36+(45)/72 mulai Rp408 juta, booking Rp5 juta, cash bertahap 60x Rp6.716.667/bulan. KPR indent diskon 10% + free AJB, SHGB, BPHTB, akad. STB Oktober 2028. WA 0823-9105-9216.",
    preloadImage: "/images/facade-highlight.webp",
    breadcrumbs: [
      { name: "Beranda", item: `${SITE_URL}/` },
      { name: "Tipe 36+(45)/72 & Hook", item: `${SITE_URL}/tipe-36-72/` },
      { name: "Simulasi Cash Bertahap 60x", item: `${SITE_URL}/simulasi-cash-bertahap/` },
      { name: "Lokasi Tembesi & Simpang Barelang", item: `${SITE_URL}/lokasi-tembesi-simpang-barelang/` },
    ],
  },
  "/tipe-36-72/": {
    path: "/tipe-36-72/",
    title: "Tipe 36+(45)/72 Buana Bukit Permata Batam | Varian Standar & Hook",
    description:
      "Detail spesifikasi Tipe 36+(45)/72 Standar (Rp408 juta), Hook LT 96 m² (Rp506 juta), dan Hook LT 115,2 m² (Rp534,5 juta) di Buana Bukit Permata Blok Ruby, Tembesi Batam. Booking Rp5 juta, STB Oktober 2028. WA Frans 0823-9105-9216.",
    keywords:
      "tipe 36 72 Buana Bukit Permata, rumah hook Tembesi Batam, tipe 36+(45)/72 Batam, rumah 2 kamar Tembesi Batam, Cipta Group Blok Ruby",
    canonical: `${SITE_URL}/tipe-36-72/`,
    ogTitle: "Tipe 36+(45)/72 & Hook — Buana Bukit Permata Blok Ruby Batam",
    ogDescription:
      "Standar LT 72 m² Rp408 juta, Hook LT 96 m² Rp506 juta, Hook LT 115,2 m² Rp534,5 juta. 2 kamar tidur, 1 kamar mandi, dapur meja beton & sink, carport cor. STB Oktober 2028.",
    preloadImage: "/images/facade-highlight.webp",
    breadcrumbs: [
      { name: "Beranda", item: `${SITE_URL}/` },
      { name: "Tipe 36+(45)/72 & Hook", item: `${SITE_URL}/tipe-36-72/` },
    ],
  },
  "/simulasi-cash-bertahap/": {
    path: "/simulasi-cash-bertahap/",
    title: "Simulasi Cash Bertahap 60x Buana Bukit Permata | Rumah Tembesi Batam",
    description:
      "Hitung angsuran rumah Tembesi Batam cash bertahap 60x tanpa BI checking. Tipe Standar Rp408 juta, booking Rp5 juta, sisa Rp403 juta, cicilan flat Rp6.716.667/bulan. Hook 96 m² Rp8.350.000/bulan, Hook 115,2 m² Rp8.825.000/bulan. WA 0823-9105-9216.",
    keywords:
      "rumah Tembesi Batam cash bertahap 60x, cash bertahap 60x cukup KTP Batam, simulasi cicilan Buana Bukit Permata, rumah tanpa BI checking Batam, KPR indent diskon 10% Batam",
    canonical: `${SITE_URL}/simulasi-cash-bertahap/`,
    ogTitle: "Simulasi Cash Bertahap 60x & KPR Indent — Buana Bukit Permata",
    ogDescription:
      "Cicilan flat 60x langsung ke pengembang: Standar 72 Rp6.716.667/bln, Hook 96 Rp8.350.000/bln, Hook 115,2 Rp8.825.000/bln. Booking Rp5 juta. Tersedia KPR indent diskon 10%.",
    preloadImage: null,
    breadcrumbs: [
      { name: "Beranda", item: `${SITE_URL}/` },
      { name: "Simulasi Cash Bertahap 60x", item: `${SITE_URL}/simulasi-cash-bertahap/` },
    ],
  },
  "/lokasi-tembesi-simpang-barelang/": {
    path: "/lokasi-tembesi-simpang-barelang/",
    title: "Lokasi Buana Bukit Permata | Rumah Dekat Simpang Barelang Tembesi Batam",
    description:
      "Rumah dekat Simpang Barelang Batam dijual: Buana Bukit Permata Tembesi berjarak sekitar 1 menit ke Bundaran Simpang Barelang, 2 menit ke Top 100 Tembesi, SP Plaza, Univ. Putera Batam & RS Awal Bros, 5 menit ke Jembatan Barelang. WA 0823-9105-9216.",
    keywords:
      "rumah dekat Simpang Barelang Batam dijual, rumah dekat Top 100 Tembesi, rumah dekat SP Plaza Batu Aji, perumahan Tembesi Sagulung Batam, akses Trans Barelang",
    canonical: `${SITE_URL}/lokasi-tembesi-simpang-barelang/`,
    ogTitle: "Lokasi Tembesi & Akses 1 Menit ke Simpang Barelang — Buana Bukit Permata",
    ogDescription:
      "Jl. Trans Barelang / Jl. Letjen Suprapto, Tembesi, Sagulung, Batam 29439. Sekitar 1 menit ke Simpang Barelang, 2 menit ke Top 100 & SP Plaza, 5 menit ke Jembatan Barelang.",
    preloadImage: "/images/denah-lokasi.webp",
    breadcrumbs: [
      { name: "Beranda", item: `${SITE_URL}/` },
      { name: "Lokasi Tembesi & Simpang Barelang", item: `${SITE_URL}/lokasi-tembesi-simpang-barelang/` },
    ],
  },
  "/404": {
    path: "/404",
    title: "Halaman Tidak Ditemukan (404) | Buana Bukit Permata Batam",
    description: "Halaman yang Anda cari tidak ditemukan. Kembali ke beranda Buana Bukit Permata atau hubungi Frans Rumah Batam di 0823-9105-9216.",
    keywords: "",
    canonical: null,
    ogTitle: "Halaman Tidak Ditemukan | Buana Bukit Permata",
    ogDescription: "Kembali ke beranda Buana Bukit Permata Tembesi Batam.",
    preloadImage: null,
    breadcrumbs: [],
    noindex: true,
  },
};

export function buildJsonLd(routePath) {
  const meta = ROUTE_META[routePath] || ROUTE_META["/"];
  if (meta.noindex) return null;

  const addressObj = {
    "@type": "PostalAddress",
    streetAddress: "Kompleks Buana Bukit Permata, Jl. Trans Barelang / Jl. Letjen Suprapto",
    addressLocality: "Tembesi, Sagulung",
    addressRegion: "Batam, Kepulauan Riau",
    postalCode: "29439",
    addressCountry: "ID",
  };

  const graph = [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Cipta Group (PT Buana Cipta Propertindo)",
      url: `${SITE_URL}/`,
      logo: OG_IMAGE_URL,
      description: "Pengembang perumahan Buana Bukit Permata di Tembesi, Sagulung, Batam, Kepulauan Riau.",
      sameAs: MARKETING_INFO.sameAs,
    },
    {
      "@type": "RealEstateAgent",
      "@id": `${SITE_URL}/#agent`,
      name: "Frans Rumah Batam",
      description: "Konsultan properti yang memasarkan Buana Bukit Permata Blok Ruby, Tembesi, Batam.",
      image: OG_IMAGE_URL,
      telephone: MARKETING_INFO.phoneIntl,
      url: `${SITE_URL}/`,
      priceRange: "Rp 408.000.000 - Rp 534.500.000",
      address: addressObj,
      openingHours: "Mo-Su 08:30-18:00",
      sameAs: MARKETING_INFO.sameAs,
    },
    {
      "@type": "SingleFamilyResidence",
      "@id": `${SITE_URL}/#property`,
      name: "Perumahan Buana Bukit Permata - Blok Ruby",
      description:
        "Rumah Tipe 36+(45)/72 Standar serta varian Hook 96 m² dan 115,2 m² di Kompleks Buana Bukit Permata, Tembesi, Sagulung, Batam. Cash bertahap 60x mulai Rp 6.716.667/bulan, booking fee Rp 5.000.000, STB Oktober 2028.",
      url: meta.canonical,
      image: OG_IMAGE_URL,
      address: addressObj,
      geo: {
        "@type": "GeoCoordinates",
        latitude: MARKETING_INFO.coordinates.lat,
        longitude: MARKETING_INFO.coordinates.lng,
      },
      numberOfBedrooms: 2,
      numberOfBathroomsTotal: 1,
      floorSize: {
        "@type": "QuantitativeValue",
        value: 45,
        unitCode: "MTK",
      },
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "408000000",
        highPrice: "534500000",
        priceCurrency: "IDR",
        offerCount: PRICELIST_UNITS.length,
        offers: PRICELIST_UNITS.map((u) => ({
          "@type": "Offer",
          name: `${u.type} (${u.block})`,
          price: String(u.price),
          priceCurrency: "IDR",
          availability: "https://schema.org/PreOrder",
          validFrom: "2026-10-01",
          priceValidUntil: "2028-10-31",
          url: `${SITE_URL}/tipe-36-72/`,
          seller: {
            "@id": `${SITE_URL}/#agent`,
          },
        })),
      },
    },
  ];

  // Include full FAQPage schema on homepage (exact match with rendered FAQSection!)
  if (routePath === "/") {
    graph.push({
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    });
  }

  if (meta.breadcrumbs && meta.breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${meta.canonical}#breadcrumb`,
      itemListElement: meta.breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: b.item,
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
