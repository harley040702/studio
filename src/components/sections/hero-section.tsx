import { Button } from '@/components/ui/button';
import OptimizedImage from '@/components/optimized-image';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative h-[80vh] min-h-[500px] w-full text-white">
      <OptimizedImage
        src="https://picsum.photos/1920/1080"
        data-ai-hint="space galaxy"
        alt="A stunning view of a distant galaxy, serving as the backdrop for the hero section."
        fill
        className="object-cover"
        quality={80}
        priority
        withOptimization={true}
        containerClassName="bg-black"
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center p-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Embark on an Interstellar Journey
        </h1>
        <p className="mt-6 max-w-3xl text-lg text-foreground/80 sm:text-xl">
          Discover breathtaking new worlds, witness cosmic wonders, and become part of the next generation of space explorers. Your adventure starts here.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Book Your Voyage
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-white/10 hover:text-white">
            Explore Missions
          </Button>
        </div>
      </div>
    </section>
  );
}
