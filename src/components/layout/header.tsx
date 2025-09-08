'use client';

import Link from 'next/link';
import { Rocket, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useState } from 'react';

const navLinks = [
  { href: '#destinations', label: 'Destinations' },
  { href: '#expeditions', label: 'Missions' },
  { href: '#about', label: 'About' },
];

export default function Header() {
  const [isSheetOpen, setSheetOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Rocket className="h-6 w-6 text-accent" />
          <span className="font-bold sm:inline-block font-headline">
            Stellar Voyages
          </span>
        </Link>
        <nav className="hidden flex-1 gap-6 text-sm font-medium md:flex">
          {navLinks.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className="text-foreground/60 transition-colors hover:text-foreground/80"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button className="hidden sm:inline-flex" variant="outline">Sign In</Button>
          <Button className="hidden sm:inline-flex bg-accent hover:bg-accent/90 text-accent-foreground">Sign Up</Button>
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col p-6 pt-12">
                <Link href="/" className="mb-8 flex items-center space-x-2" onClick={() => setSheetOpen(false)}>
                  <Rocket className="h-6 w-6 text-accent" />
                  <span className="font-bold font-headline">Stellar Voyages</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map(({ href, label }) => (
                    <Link
                      key={label}
                      href={href}
                      className="py-2 text-lg font-medium"
                      onClick={(e) => {
                        e.preventDefault();
                        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                        setSheetOpen(false);
                      }}
                    >
                      {label}
                    </Link>
                  ))}
                </nav>
                 <div className="mt-8 flex flex-col gap-4">
                    <Button variant="outline">Sign In</Button>
                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Sign Up</Button>
                 </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
