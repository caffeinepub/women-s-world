function smoothScrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">About Us</h2>
          <div className="section-underline" />
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-charcoal mb-5">
              Welcome to Women's World
            </h3>
            <p className="text-gray-600 leading-relaxed mb-5 text-base md:text-lg">
              Your one-stop destination for all women's fashion needs in Bhopal. We offer a wide range of products
              including clothing, accessories, footwear, and beauty essentials — curated with love for the modern woman.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8 text-base md:text-lg">
              Located conveniently on J.K. Road, we have been serving our customers with the best quality products and
              excellent service. Step in and discover a world of style crafted just for you.
            </p>
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo('#products');
              }}
              className="btn-primary inline-block"
            >
              Explore Products
            </a>
          </div>

          {/* Right: Image */}
          <div className="flex justify-center">
            <img
              src="/assets/generated/about-illustration.dim_600x400.png"
              alt="Women's World store illustration"
              className="w-full max-w-md rounded-3xl shadow-xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
