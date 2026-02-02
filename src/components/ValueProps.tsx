import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target, Palette, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: Target,
    title: 'Results driven, budget smart',
    description: 'Strategic designs that maximize ROI while respecting your investment.',
  },
  {
    icon: Palette,
    title: 'Unique Lifestyle',
    description: 'Your brand deserves to stand out. No templates, only custom solutions.',
  },
  {
    icon: TrendingUp,
    title: 'Converting Visits',
    description: 'We design with conversion in mind, turning visitors into customers.',
  },
];

const ValueProps = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.value-title',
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
        '.value-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.value-cards',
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
        <h2 className="value-title heading-md text-center mb-16">
          Results driven, budget smart
        </h2>

        <div className="value-cards grid md:grid-cols-3 gap-6 lg:gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="value-card card-editorial text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-blush flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <value.icon className="w-7 h-7 text-foreground" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl mb-3">{value.title}</h3>
              <p className="body-sm">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;
