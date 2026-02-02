import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TestimonialProps {
  avatarImage: string;
}

const Testimonial = ({ avatarImage }: TestimonialProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.testimonial-content',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding">
      <div className="container-editorial max-w-4xl">
        <div className="testimonial-content text-center">
          <p className="font-serif text-2xl md:text-3xl lg:text-4xl leading-relaxed mb-8">
            "Working with Jules was transformational. She didn't just redesign our website—she 
            reimagined our entire digital presence with creativity and strategic thinking that 
            elevated our brand beyond what we thought possible."
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <img
              src={avatarImage}
              alt="Client"
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="text-left">
              <p className="font-medium text-foreground">Sarah Mitchell</p>
              <p className="body-sm">Founder, Horizon Interiors</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
