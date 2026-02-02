import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16 md:py-24">
      <div className="container-editorial">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Left - CTA */}
          <div className="md:col-span-1">
            <h2 className="heading-md mb-4">
              Ready to bring your <span className="italic-serif">ideas to life?</span>
            </h2>
            <Link 
              to="/contact"
              className="mt-6 inline-flex items-center justify-center px-6 py-3 border border-primary-foreground text-primary-foreground font-sans text-sm font-medium rounded-full transition-all duration-300 hover:bg-primary-foreground hover:text-primary"
            >
              Book a Free Call
            </Link>
          </div>

          {/* Work links */}
          <div>
            <h3 className="font-serif text-xl mb-6">Work</h3>
            <ul className="space-y-3">
              {['Adriano', 'Horizon Interiors', 'Urban Wheels', 'Conservation Montgomery'].map((item) => (
                <li key={item}>
                  <a href="#" className="body-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors underline-animation">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect links */}
          <div>
            <h3 className="font-serif text-xl mb-6">Connect</h3>
            <ul className="space-y-3">
              {[
                { label: 'Email', href: 'mailto:hello@julesstudio.co' },
                { label: 'LinkedIn', href: '#' },
                { label: 'Instagram', href: '#' },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="body-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors underline-animation">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-primary-foreground/20">
          <p className="text-sm text-primary-foreground/60 text-center md:text-left">
            Site design and development by Jules Studio. Headshots by{' '}
            <span className="underline">Victor Maldonado</span>. Illustrations by{' '}
            <span className="underline">Claudia Fuentes</span>.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
