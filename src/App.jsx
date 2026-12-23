import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickHighlights from './components/QuickHighlights';
import UnitSpecs from './components/UnitSpecs';
import StrategicLocation from './components/StrategicLocation';
import Facilities from './components/Facilities';
import VideoProgress from './components/VideoProgress';
import VisualGallery from './components/VisualGallery';
import OfficialPricelist from './components/OfficialPricelist';
import KprCalculator from './components/KprCalculator';
import FAQSection from './components/FAQSection';
import ContactBookingForm from './components/ContactBookingForm';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ImageModal from './components/ImageModal';

import TipeUnitPage from './pages/TipeUnitPage';
import SimulasiCashPage from './pages/SimulasiCashPage';
import LokasiBarelangPage from './pages/LokasiBarelangPage';
import NotFoundPage from './pages/NotFoundPage';

export function normalizeRoute(pathname) {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/index\.html$/i, '').replace(/\/+$/, '') + '/';
  if (cleaned === '/tipe-36-72/') return '/tipe-36-72/';
  if (cleaned === '/simulasi-cash-bertahap/') return '/simulasi-cash-bertahap/';
  if (cleaned === '/lokasi-tembesi-simpang-barelang/') return '/lokasi-tembesi-simpang-barelang/';
  return '/404';
}

export default function App({ initialPath }) {
  const resolvedPath =
    initialPath !== undefined
      ? initialPath
      : typeof window !== 'undefined'
        ? normalizeRoute(window.location.pathname)
        : '/';

  const [modalData, setModalData] = useState({
    isOpen: false,
    imageSrc: '',
    title: '',
    desc: '',
  });

  const handleOpenModal = (imageSrc, title, desc) => {
    setModalData({
      isOpen: true,
      imageSrc,
      title,
      desc,
    });
  };

  const handleCloseModal = () => {
    setModalData((prev) => ({
      ...prev,
      isOpen: false,
    }));
  };

  const renderPage = () => {
    switch (resolvedPath) {
      case '/':
        return (
          <>
            <Hero onOpenModal={handleOpenModal} />
            <QuickHighlights />
            <UnitSpecs onOpenModal={handleOpenModal} />
            <StrategicLocation onOpenModal={handleOpenModal} />
            <Facilities onOpenModal={handleOpenModal} />
            <VideoProgress />
            <VisualGallery onOpenModal={handleOpenModal} />
            <OfficialPricelist />
            <KprCalculator />
            <FAQSection />
            <ContactBookingForm />
          </>
        );
      case '/tipe-36-72/':
        return <TipeUnitPage onOpenModal={handleOpenModal} />;
      case '/simulasi-cash-bertahap/':
        return <SimulasiCashPage />;
      case '/lokasi-tembesi-simpang-barelang/':
        return <LokasiBarelangPage onOpenModal={handleOpenModal} />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col selection:bg-primary-container selection:text-white">
      <Navbar currentPath={resolvedPath} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <FloatingWhatsApp />
      <ImageModal
        isOpen={modalData.isOpen}
        onClose={handleCloseModal}
        imageSrc={modalData.imageSrc}
        title={modalData.title}
        desc={modalData.desc}
      />
    </div>
  );
}
