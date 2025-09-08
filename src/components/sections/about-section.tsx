import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4 flex flex-col justify-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Pioneering the Future of Space Travel
            </h2>
            <p className="text-muted-foreground md:text-xl/relaxed">
              Stellar Voyages was founded with a singular mission: to make space accessible to all of humanity. We believe that the exploration of the cosmos is not a privilege for the few, but a right for the many. Our team consists of veteran astronauts, brilliant engineers, and passionate explorers dedicated to safety, innovation, and the spirit of adventure.
            </p>
            <p className="text-muted-foreground md:text-xl/relaxed">
              Using cutting-edge propulsion systems and state-of-the-art spacecraft, we offer unparalleled travel experiences. Join us as we write the next chapter in human history, together.
            </p>
            <div className="pt-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Learn More About Our Mission
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <Image
              src="https://picsum.photos/700/700"
              data-ai-hint="spacecraft interior"
              width={700}
              height={700}
              alt="An illustration of a futuristic spacecraft interior."
              className="rounded-xl object-cover shadow-2xl aspect-square"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
