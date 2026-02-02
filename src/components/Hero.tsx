import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface HeroProps {
  heroImage: string;
}

const Hero = ({ heroImage }: HeroProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate hero elements after preloader
      const tl = gsap.timeline({ delay: 2 });

      tl.fromTo(
        '.hero-label',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      );

      tl.fromTo(
        '.hero-title span',
        { y: '100%' },
        { y: '0%', duration: 1, stagger: 0.1, ease: 'power3.out' },
        '-=0.3'
      );

      tl.fromTo(
        '.hero-subtitle',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      );

      tl.fromTo(
        '.hero-cta',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.4'
      );

      tl.fromTo(
        '.hero-image',
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' },
        '-=0.8'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="min-h-screen pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="container-editorial">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="order-2 lg:order-1">
            <p className="hero-label body-sm uppercase tracking-widest mb-4 text-muted-foreground">
              Hi I'm Jules
            </p>
            
            <h1 className="hero-title heading-xl mb-6">
              <span className="block overflow-hidden">
                <span className="inline-block">Designing for</span>
              </span>
              <span className="block overflow-hidden">
                <span className="inline-block italic-serif">results.</span>
              </span>
            </h1>

            <p className="hero-subtitle body-lg mb-8 max-w-lg">
              I help ambitious brands and startups craft beautiful, conversion-focused 
              websites that deliver real business growth.
            </p>

            <div className="hero-cta flex flex-wrap items-center gap-4">
              <button 
                onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                Book a Free Call
              </button>
              <button 
                onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline"
              >
                View Work
              </button>
            </div>
          </div>

          {/* Right - Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="hero-image relative">
              <div className="relative w-72 h-96 md:w-80 md:h-[28rem] lg:w-96 lg:h-[32rem]">
                <img
                  src={heroImage}
                  alt="Jules - Designer & Developer"
                  className="w-full h-full object-cover rounded-3xl shadow-2xl"
                />
                {/* Decorative elements */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blush rounded-2xl -z-10" />
                <div className="absolute -top-4 -left-4 w-16 h-16 border-2 border-primary/20 rounded-xl -z-10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
