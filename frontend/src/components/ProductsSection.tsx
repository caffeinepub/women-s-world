interface ProductCard {
  icon: string;
  title: string;
  description: string;
}

const products: ProductCard[] = [
  {
    icon: '👚',
    title: "Women's Clothing",
    description: 'Latest trends in dresses, sarees, Kurtis and more — for every occasion.',
  },
  {
    icon: '👜',
    title: 'Accessories',
    description: 'Bags, jewelry, scarves, and fashion accessories to complete your look.',
  },
  {
    icon: '👠',
    title: 'Footwear',
    description: 'Heels, sandals, flats, and casual shoes for every style and season.',
  },
  {
    icon: '💄',
    title: 'Beauty Products',
    description: 'Cosmetics, skincare essentials, and fragrances for your daily glow.',
  },
];

export default function ProductsSection() {
  return (
    <section id="products" className="py-24 px-6 bg-blush">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">Our Products</h2>
          <div className="section-underline" />
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.title}
              className="bg-white rounded-2xl p-8 text-center shadow-sm hover:-translate-y-3 hover:shadow-xl transition-all duration-300 cursor-default group"
            >
              <div className="text-5xl mb-5 group-hover:scale-110 transition-transform duration-300">
                {product.icon}
              </div>
              <h3 className="font-display font-semibold text-xl text-charcoal mb-3">{product.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{product.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
