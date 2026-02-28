import heroBg from "@/assets/hero-campus.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Crestwood Academy campus aerial view"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/70 via-navy/60 to-navy-dark/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-gold-light opacity-0 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Est. 2004 · Excellence in Education
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-cream opacity-0 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          Nurturing Global Leaders
          <br />
          <span className="text-gradient-gold">of Tomorrow</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-cream/70 opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }}>
          Where tradition meets innovation — shaping minds, building character,
          and inspiring futures at one of the nation's most distinguished institutions.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.8s" }}>
          <a
            href="#gallery"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-8 py-3.5 font-semibold text-accent-foreground transition-all hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/20"
          >
            Explore Campus
          </a>
          <a
            href="#story"
            className="inline-flex items-center gap-2 rounded-md border border-cream/30 px-8 py-3.5 font-semibold text-cream transition-all hover:border-gold hover:text-gold"
          >
            Watch Our Story
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in" style={{ animationDelay: "1.2s" }}>
        <div className="h-12 w-7 rounded-full border-2 border-cream/30 flex justify-center pt-2">
          <div className="h-2 w-1 rounded-full bg-gold animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
