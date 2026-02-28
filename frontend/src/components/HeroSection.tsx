function smoothScrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
      style={{
        backgroundImage: `url('/assets/generated/hero-bg.dim_1440x900.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 px-6 max-w-3xl mx-auto">
        <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-5 animate-fade-in-up leading-tight tracking-tight">
          Women's World
        </h1>
        <p className="text-white/90 text-xl md:text-2xl mb-10 animate-fade-in-up-delay font-light tracking-wide">
          Your Destination for Fashion &amp; Style in Bhopal
        </p>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            smoothScrollTo('#contact');
          }}
          className="btn-primary animate-fade-in-up-delay2 inline-block"
        >
          Visit Us Today
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/70 rounded-full animate-scroll-dot" />
        </div>
      </div>
    </section>
  );
}
