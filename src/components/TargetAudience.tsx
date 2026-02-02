import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const audiences = [
  'Non-Profits',
  'Small Businesses',
  'Startups',
  'Event Planners',
  'Ecommerce Businesses',
  'Agencies',
  'Personal Brands',
];

const TargetAudience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.audience-tag',
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-12 bg-blush">
      <div className="container-editorial">
        <div className="flex flex-wrap items-center justify-center gap-4">
          {audiences.map((audience, index) => (
            <span
              key={index}
              className="audience-tag inline-flex items-center gap-2 px-5 py-2 bg-background rounded-full body-sm"
            >
              <span className="w-1 h-1 rounded-full bg-foreground" />
              {audience}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
