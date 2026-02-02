import { useEffect, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    // Show logo after a brief delay
    const logoTimer = setTimeout(() => setShowLogo(true), 300);

    // Animation timeline
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    // Logo fade in
    tl.to('.preloader-logo', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.5,
    });

    // Hold for a moment
    tl.to({}, { duration: 0.5 });

    // Curtains split
    tl.to('.curtain-top', {
      y: '-100%',
      duration: 1,
      ease: 'power4.inOut',
    }, '-=0.2');

    tl.to('.curtain-bottom', {
      y: '100%',
      duration: 1,
      ease: 'power4.inOut',
    }, '<');

    return () => {
      clearTimeout(logoTimer);
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div className="curtain">
      {/* Top curtain */}
      <div className="curtain-top flex items-end justify-center pb-4">
        {showLogo && (
          <div className="preloader-logo opacity-0 translate-y-4 text-primary-foreground">
            <span className="font-serif text-3xl md:text-4xl tracking-wide">jules</span>
            <span className="mx-2 text-primary-foreground/60">•</span>
            <span className="font-serif text-3xl md:text-4xl tracking-wide">studio</span>
          </div>
        )}
      </div>
      
      {/* Bottom curtain */}
      <div className="curtain-bottom" />
    </div>
  );
};

export default Preloader;
