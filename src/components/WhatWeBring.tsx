import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  { category: 'left', items: ['Squarespace', 'Website Design', 'Crafting Images', 'Brand Design'] },
  { category: 'right', items: ['Wix Studio', 'Webflow/Framer', 'Cohesive aesthetically', 'Prototyping Canva'] },
];

interface WhatWeBringProps {
  images: string[];
}

const WhatWeBring = ({ images }: WhatWeBringProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bring-title',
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

      gsap.fromTo(
        '.bring-item',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.bring-grid',
            start: 'top 85%',
          },
        }
      );

      gsap.fromTo(
        '.bring-image',
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.bring-images',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-secondary/30">
      <div className="container-editorial">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Images */}
          <div className="bring-images grid grid-cols-2 gap-4">
            {images.map((img, i) => (
              <div
                key={i}
                className={`bring-image overflow-hidden rounded-2xl ${
                  i === 0 ? 'row-span-2' : ''
                }`}
              >
                <img
                  src={img}
                  alt={`Showcase ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Right - Content */}
          <div className="flex flex-col justify-center">
            <h2 className="bring-title heading-md mb-8">
              What we bring to the <span className="italic-serif">table...</span>
            </h2>

            <div className="bring-grid grid grid-cols-2 gap-8">
              {capabilities.map((group, i) => (
                <div key={i} className="space-y-3">
                  {group.items.map((item, j) => (
                    <p key={j} className="bring-item body-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                      {item}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <div className="mt-12">
              <h3 className="font-serif text-3xl italic mb-4">Brand Design</h3>
              <p className="body-sm max-w-md">
                Comprehensive brand identity packages that establish your unique market position 
                and create lasting impressions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeBring;
