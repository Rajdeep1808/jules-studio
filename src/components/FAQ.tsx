import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'What are your preferred platforms?',
    answer: 'I specialize in Webflow, Framer, and Squarespace for most projects. For custom solutions, I work with React and modern JavaScript frameworks. The choice depends on your specific needs, budget, and long-term goals.',
  },
  {
    question: 'Do you work with clients abroad?',
    answer: 'Absolutely! I work with clients globally and have experience managing projects across different time zones. We can communicate through video calls, email, and project management tools.',
  },
  {
    question: "What's your design process?",
    answer: 'My process includes discovery, strategy, wireframing, design, development, and launch. Each phase involves collaboration and feedback to ensure the final product exceeds expectations.',
  },
  {
    question: 'How much will the Development cost?',
    answer: 'Project costs vary based on scope, complexity, and timeline. I offer packages starting from $3,000 for simple websites to $15,000+ for comprehensive brand and web solutions. Let us discuss your specific needs.',
  },
];

const FAQ = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.faq-title',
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
        '.faq-item',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.faq-list',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding">
      <div className="container-editorial max-w-3xl">
        <h2 className="faq-title heading-lg text-center mb-16 italic-serif">FAQs</h2>

        <Accordion type="single" collapsible className="faq-list">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="faq-item border-b border-border">
              <AccordionTrigger className="py-6 text-left font-serif text-xl hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 body-md">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
