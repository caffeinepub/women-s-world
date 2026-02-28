import { MapPin, Phone, Clock } from 'lucide-react';

interface ContactItem {
  icon: React.ReactNode;
  label: string;
  detail: string;
}

const contactItems: ContactItem[] = [
  {
    icon: <MapPin size={20} />,
    label: 'Address',
    detail: 'J.K. Road, Bhopal, Madhya Pradesh',
  },
  {
    icon: <Phone size={20} />,
    label: 'Phone',
    detail: '+91 755XXXXXXX',
  },
  {
    icon: <Clock size={20} />,
    label: 'Hours',
    detail: 'Mon – Sat: 10:00 AM – 8:00 PM',
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">Contact Us</h2>
          <div className="section-underline" />
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left: Contact Info */}
          <div className="bg-blush rounded-3xl p-8 md:p-10">
            <h3 className="font-display text-2xl font-semibold text-charcoal mb-8">Get in Touch</h3>
            <div className="flex flex-col gap-6">
              {contactItems.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-rose flex items-center justify-center text-white shadow-md">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal text-sm uppercase tracking-wide mb-1">{item.label}</p>
                    <p className="text-gray-600 text-base">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Map Placeholder */}
          <div className="bg-gray-100 rounded-3xl min-h-[300px] flex flex-col items-center justify-center gap-4 p-8 border-2 border-dashed border-gray-200">
            <div className="w-16 h-16 rounded-full bg-rose/10 flex items-center justify-center">
              <MapPin size={32} className="text-rose" />
            </div>
            <div className="text-center">
              <p className="font-display font-semibold text-charcoal text-lg mb-1">Map Location</p>
              <p className="text-gray-500 text-sm">J.K. Road, Bhopal, Madhya Pradesh</p>
            </div>
            <a
              href="https://maps.google.com/?q=JK+Road+Bhopal+Madhya+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-2 text-sm"
            >
              Open in Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
