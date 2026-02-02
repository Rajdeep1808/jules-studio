import { useState, useEffect } from 'react';
import { useLenis } from '@/hooks/useLenis';
import Preloader from '@/components/Preloader';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ValueProps from '@/components/ValueProps';
import Portfolio from '@/components/Portfolio';
import LogoMarquee from '@/components/LogoMarquee';
import Services from '@/components/Services';
import WhatWeBring from '@/components/WhatWeBring';
import Testimonial from '@/components/Testimonial';
import TargetAudience from '@/components/TargetAudience';
import FAQ from '@/components/FAQ';
import Booking from '@/components/Booking';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

// Import images
import heroHeadshot from '@/assets/hero-headshot.jpg';
import portfolio1 from '@/assets/portfolio-1.jpg';
import portfolio2 from '@/assets/portfolio-2.jpg';
import portfolio3 from '@/assets/portfolio-3.jpg';
import portfolio4 from '@/assets/portfolio-4.jpg';
import servicesImage from '@/assets/services-image.jpg';
import bookingIllustration from '@/assets/booking-illustration.png';
import showcase1 from '@/assets/showcase-1.jpg';
import showcase2 from '@/assets/showcase-2.jpg';
import testimonialAvatar from '@/assets/testimonial-avatar.jpg';

const portfolioItems = [
  { title: 'Horizon Interiors', category: 'Website Design & Development', image: portfolio1 },
  { title: 'Urban Wheels', category: 'E-commerce & Branding', image: portfolio2 },
  { title: 'Adriano', category: 'Brand Identity', image: portfolio3 },
  { title: 'Conservation Montgomery', category: 'Website Redesign', image: portfolio4 },
];

const showcaseImages = [showcase1, showcase2, showcase2];

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useLenis();

  useEffect(() => {
    // Disable scroll during preloader
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  const handlePreloaderComplete = () => {
    setIsLoading(false);
    setTimeout(() => setShowContent(true), 100);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Preloader */}
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}

      {/* Main Content */}
      <div className={`transition-opacity duration-500 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        <Header />
        <main>
          <Hero heroImage={heroHeadshot} />
          <ValueProps />
          <Portfolio items={portfolioItems} />
          <LogoMarquee />
          <Services servicesImage={servicesImage} />
          <WhatWeBring images={showcaseImages} />
          <Testimonial avatarImage={testimonialAvatar} />
          <TargetAudience />
          <FAQ />
          <CTA />
          <Booking illustrationImage={bookingIllustration} />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
