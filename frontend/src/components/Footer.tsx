import { Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'womens-world');

  return (
    <footer className="bg-charcoal text-white py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-3 text-center">
        <div className="flex items-center gap-2 text-2xl font-display font-bold mb-1">
          <span>👗</span>
          <span>Women's World</span>
        </div>
        <p className="text-white/70 text-sm">Located at J.K. Road, Bhopal, Madhya Pradesh</p>
        <div className="w-16 h-px bg-white/20 my-1" />
        <p className="text-white/60 text-sm">
          &copy; {year} Women's World. All Rights Reserved.
        </p>
        <p className="text-white/40 text-xs flex items-center gap-1">
          Built with{' '}
          <Heart size={12} className="text-rose fill-rose" />{' '}
          using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white/70 transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}
