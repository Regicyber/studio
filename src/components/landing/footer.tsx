import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full py-6 border-t border-border/40 bg-black">
      <div className="container flex flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
        <p className="text-sm text-foreground/60">
          © {new Date().getFullYear()} MammyAfrika. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <Link href="#" className="text-foreground/60 hover:text-primary transition-colors" aria-label="Facebook">
            <Facebook className="h-5 w-5" />
            <span className="sr-only">Facebook</span>
          </Link>
          <Link href="#" className="text-foreground/60 hover:text-primary transition-colors" aria-label="Instagram">
            <Instagram className="h-5 w-5" />
            <span className="sr-only">Instagram</span>
          </Link>
          <Link href="#" className="text-foreground/60 hover:text-primary transition-colors" aria-label="Twitter">
            <Twitter className="h-5 w-5" />
            <span className="sr-only">Twitter</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
