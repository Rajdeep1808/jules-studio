import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CTA = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-content',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-blush/50">
      <div className="container-editorial max-w-3xl text-center cta-content">
        <p className="body-sm uppercase tracking-widest mb-4 text-muted-foreground">
          Not sure where to start?
        </p>
        <h2 className="heading-lg mb-6">
          Start with a <span className="italic-serif">free</span> design audit
        </h2>
        <p className="body-lg mb-8 max-w-xl mx-auto">
          We'll analyze your current website or brand and give you actionable insights to 
          improve your digital presence.
        </p>
        <Link 
          to="/contact"
          className="btn-outline"
        >
          Get Started
        </Link>
      </div>
    </section>
  );
};

export default CTA;
