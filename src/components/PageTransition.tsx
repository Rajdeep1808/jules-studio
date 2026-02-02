import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';

interface PageTransitionProps {
  children: React.ReactNode;
}

const PageTransition = ({ children }: PageTransitionProps) => {
  const location = useLocation();
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [displayChildren, setDisplayChildren] = useState(children);
  const [isAnimating, setIsAnimating] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Skip animation on first render
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (isAnimating) return;

    setIsAnimating(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setDisplayChildren(children);
        setIsAnimating(false);
      },
    });

    // Animate overlay in (curtain closes)
    tl.set(overlayRef.current, { 
      display: 'flex',
      yPercent: 100 
    });

    tl.to(overlayRef.current, {
      yPercent: 0,
      duration: 0.5,
      ease: 'power3.inOut',
    });

    // Fade out content
    tl.to(contentRef.current, {
      opacity: 0,
      duration: 0.2,
    }, '<');

    // Small pause at the top
    tl.to({}, { duration: 0.15 });

    // Animate overlay out (curtain opens) - after children update
    tl.add(() => {
      setDisplayChildren(children);
      window.scrollTo(0, 0);
    });

    tl.set(contentRef.current, { opacity: 0 });

    tl.to(overlayRef.current, {
      yPercent: -100,
      duration: 0.5,
      ease: 'power3.inOut',
    });

    // Fade in new content
    tl.to(contentRef.current, {
      opacity: 1,
      duration: 0.4,
      ease: 'power2.out',
    }, '-=0.3');

    tl.set(overlayRef.current, { display: 'none' });

    return () => {
      tl.kill();
    };
  }, [location.pathname]);

  return (
    <>
      {/* Transition Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[100] hidden items-center justify-center bg-primary"
        style={{ transform: 'translateY(100%)' }}
      >
        <div className="text-center">
          <span className="font-serif text-2xl md:text-3xl text-primary-foreground tracking-wide">
            jules
          </span>
          <span className="text-primary-foreground/60 mx-2">•</span>
          <span className="font-serif text-2xl md:text-3xl text-primary-foreground tracking-wide">
            studio
          </span>
        </div>
      </div>

      {/* Page Content */}
      <div ref={contentRef}>
        {displayChildren}
      </div>
    </>
  );
};

export default PageTransition;
