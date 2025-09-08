'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-gradient-to-b from-background to-background/80 px-4 backdrop-blur-sm md:px-6">
      <Link href="/" className="flex items-center gap-2">
        <span className="text-xl font-bold tracking-wider text-primary">
          MODULAR MAJESTICS LOGISTIC
        </span>
      </Link>
      <div className="flex w-full items-center justify-end gap-4">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground hidden md:inline">Welcome, Admin</span>
          <span className="font-medium">(adlaonharley@gmail.com)</span>
          <Badge variant="outline" className="border-primary text-primary">Admin</Badge>
        </div>
        <Button variant="destructive" size="sm">
          Logout
        </Button>
      </div>
    </header>
  );
}
