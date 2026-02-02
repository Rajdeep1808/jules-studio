import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface BookingProps {
  illustrationImage: string;
}

const Booking = ({ illustrationImage }: BookingProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.booking-content',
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
    <section ref={sectionRef} id="booking" className="section-padding">
      <div className="container-editorial">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Content */}
          <div className="booking-content">
            <h2 className="heading-lg mb-4">
              Let's <span className="italic-serif">connect.</span>
            </h2>
            <p className="body-lg mb-8">
              Schedule a brief chat or, email us at{' '}
              <a href="mailto:hello@julesstudio.co" className="underline-animation font-medium text-foreground">
                hello@julesstudio.co
              </a>
            </p>

            <div className="mt-8">
              <img
                src={illustrationImage}
                alt="Schedule illustration"
                className="w-64 md:w-80"
              />
            </div>
          </div>

          {/* Right - Cal.com Embed Placeholder */}
          <div className="bg-card rounded-2xl shadow-lg p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                <span className="text-destructive font-medium">JS</span>
              </div>
              <div>
                <p className="font-medium text-foreground">Jules Studio</p>
                <p className="body-sm">15 Min Discovery Call</p>
              </div>
            </div>

            <p className="body-sm mb-6">
              A quick video call to get to know each other, and hear a little bit about your project.
              We welcome any questions you may have.
            </p>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                15m
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Google Meet
              </span>
            </div>

            {/* Calendar placeholder */}
            <div className="border border-border rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="font-medium">February 2026</span>
                <div className="flex gap-2">
                  <button className="p-1 hover:bg-muted rounded">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button className="p-1 hover:bg-muted rounded">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center text-sm">
                {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => (
                  <div key={day} className="text-muted-foreground text-xs py-2">{day}</div>
                ))}
                {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => (
                  <button
                    key={day}
                    className={`py-2 rounded-lg transition-colors ${
                      [3, 4, 5, 10, 11, 12, 17, 18, 19, 24, 25, 26].includes(day)
                        ? 'hover:bg-primary hover:text-primary-foreground font-medium'
                        : 'text-muted-foreground cursor-not-allowed'
                    } ${day === 3 ? 'bg-primary text-primary-foreground' : ''}`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <a
              href="https://cal.com/rajdeep-mondal-qjbj40/30-minute-consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full text-center"
            >
              Open Full Calendar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
