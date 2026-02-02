import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (!isHomePage) {
      navigate('/');
      // Wait for navigation, then scroll
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div className="container-editorial">
        <nav
          className={`flex items-center justify-between px-6 py-3 rounded-full transition-all duration-300 ${
            isScrolled
              ? 'bg-background/80 backdrop-blur-md shadow-sm'
              : 'bg-background/60 backdrop-blur-sm'
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="font-serif text-xl tracking-wide">jules</span>
            <span className="text-muted-foreground">•</span>
            <span className="font-serif text-xl tracking-wide">studio</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('work')}
              className="body-sm text-foreground underline-animation"
            >
              Work
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="body-sm text-foreground underline-animation"
            >
              Services
            </button>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="btn-primary text-sm"
            >
              Book a Free Call
            </Link>
            <div className="hidden md:flex items-center gap-1 text-sm text-muted-foreground">
              <span>EN</span>
              <span className="text-border">|</span>
              <span className="opacity-60">ES</span>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
