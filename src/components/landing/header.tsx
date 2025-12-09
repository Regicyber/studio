import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Header() {
  const navItems = [
    { name: 'Our Vision', href: '#vision' },
    { name: 'Pillars', href: '#pillars' },
    { name: 'Offerings', href: '#offerings' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="font-bold text-primary text-xl font-headline">MammyAfrika</span>
        </Link>
        <nav className="hidden flex-1 items-center space-x-6 text-sm font-medium md:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button asChild>
            <Link href="#contact">Begin Your Journey</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
