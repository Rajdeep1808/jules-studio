const logos = [
  'ADRIANO',
  'Conservation Montgomery',
  'ARTWORKS+TIME Management',
  'AVNA',
  'Luxe Brands',
  'Horizon Interiors',
];

const LogoMarquee = () => {
  return (
    <section className="py-12 border-y border-border overflow-hidden">
      <div className="relative">
        <div className="flex animate-marquee">
          {/* First set of logos */}
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-12 flex items-center"
            >
              <span className="font-serif text-xl md:text-2xl text-muted-foreground whitespace-nowrap">
                {logo}
              </span>
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {logos.map((logo, index) => (
            <div
              key={`dup-${index}`}
              className="flex-shrink-0 px-12 flex items-center"
            >
              <span className="font-serif text-xl md:text-2xl text-muted-foreground whitespace-nowrap">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="text-center body-sm mt-6">
        We've been the creative partner for brands of all sizes, from startups to enterprises.
      </p>
    </section>
  );
};

export default LogoMarquee;
