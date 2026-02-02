import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Cal, { getCalApi } from '@calcom/embed-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLenis } from '@/hooks/useLenis';
import bookingIllustration from '@/assets/booking-illustration.png';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useLenis();

  useEffect(() => {
    (async function () {
      const cal = await getCalApi();
      cal('ui', {
        theme: 'light',
        styles: { 
          branding: { brandColor: '#E74C3C' },
          body: { background: 'transparent' },
        },
        hideEventTypeDetails: false,
        layout: 'month_view',
      });
    })();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate left content
      gsap.fromTo(
        '.contact-left',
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

      // Animate calendar widget
      gsap.fromTo(
        '.contact-calendar',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.2,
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
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section ref={sectionRef} className="section-padding pt-32 md:pt-40">
          <div className="container-editorial">
            <div className="grid lg:grid-cols-[1fr,auto] gap-12 lg:gap-16 items-start">
              {/* Left - Content */}
              <div className="contact-left">
                <h1 className="heading-xl mb-6">
                  Let's <span className="italic-serif">connect.</span>
                </h1>
                <p className="body-lg mb-8">
                  Schedule a brief chat or, email us at{' '}
                  <a 
                    href="mailto:hello@julesstudio.co" 
                    className="underline-animation font-medium text-foreground"
                  >
                    hello@julesstudio.co
                  </a>
                </p>

                <div className="mt-8">
                  <img
                    src={bookingIllustration}
                    alt="Schedule illustration"
                    className="w-full max-w-xs lg:max-w-sm"
                  />
                </div>
              </div>

              {/* Right - Compact Cal.com Embed */}
              <div className="contact-calendar w-full lg:w-[720px] xl:w-[800px]">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                  <Cal
                    calLink="rajdeep-mondal-qjbj40/15min"
                    style={{ 
                      width: '100%', 
                      height: '540px',
                      minHeight: '540px',
                      overflow: 'hidden',
                    }}
                    config={{
                      layout: 'month_view',
                      theme: 'light',
                      hideEventTypeDetails: 'false',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
