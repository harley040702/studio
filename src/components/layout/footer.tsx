import Link from 'next/link';
import { Rocket, Twitter, Github, Dribbble } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background py-12">
      <div className="container grid max-w-screen-2xl grid-cols-1 gap-8 md:grid-cols-3">
        <div className="flex flex-col items-start gap-4">
          <Link href="/" className="flex items-center space-x-2">
            <Rocket className="h-6 w-6 text-accent" />
            <span className="text-lg font-bold font-headline">Stellar Voyages</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Exploring new worlds since 2042.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm md:col-span-2 md:grid-cols-4">
          <div className="space-y-3">
            <h4 className="font-semibold">Company</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Careers</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Press</Link></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold">Destinations</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Mars</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Kepler-186f</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Titan</Link></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold">Connect</h4>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" asChild>
                <Link href="#"><Twitter className="h-5 w-5" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#"><Github className="h-5 w-5" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#"><Dribbble className="h-5 w-5" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="container mt-8 flex max-w-screen-2xl items-center justify-between border-t border-border/40 pt-8 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Stellar Voyages Inc. All rights reserved.</p>
        <p>Made for the final frontier.</p>
      </div>
    </footer>
  );
}
