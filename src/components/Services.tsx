import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Website Design, Development & Maintenance',
    description: 'From concept to launch and beyond. Full-service web solutions that grow with your business.',
  },
  {
    title: 'Elevating your Digital Presence',
    description: 'Strategic digital transformation that positions your brand for success.',
  },
  {
    title: 'Branding Packages',
    description: 'Comprehensive identity systems that make your brand unforgettable.',
  },
];

interface ServicesProps {
  servicesImage: string;
}

const Services = ({ servicesImage }: ServicesProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.services-title',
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
        '.service-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-list',
            start: 'top 85%',
          },
        }
      );

      gsap.fromTo(
        '.services-image',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-image',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="section-padding">
      <div className="container-editorial">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Services list */}
          <div>
            <h2 className="services-title heading-md mb-12">
              I how can help <span className="italic-serif">you...</span>
            </h2>

            <div className="services-list space-y-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="service-item group cursor-pointer border-b border-border pb-6"
                >
                  <h3 className="font-serif text-xl md:text-2xl mb-2 group-hover:translate-x-2 transition-transform duration-300">
                    {service.title}
                  </h3>
                  <p className="body-sm max-w-md">{service.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Image */}
          <div className="services-image relative">
            <div className="sticky top-32">
              <img
                src={servicesImage}
                alt="Services showcase"
                className="w-full aspect-[3/4] object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
