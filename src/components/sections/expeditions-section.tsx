'use client';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';

const expeditions = [
  {
    title: 'Martian Geological Survey',
    duration: '6 Months',
    image: 'https://picsum.photos/600/800?random=4',
    hint: 'astronaut mars'
  },
  {
    title: 'Europa Deep-Ocean Probe',
    duration: '2 Years',
    image: 'https://picsum.photos/600/800?random=5',
    hint: 'submersible alien ocean'
  },
  {
    title: 'Alpha Centauri First Contact',
    duration: '25 Years',
    image: 'https://picsum.photos/600/800?random=6',
    hint: 'futuristic spaceship'
  },
  {
    title: 'Asteroid Belt Mining',
    duration: '1 Year',
    image: 'https://picsum.photos/600/800?random=7',
    hint: 'space mining'
  },
    {
    title: 'Galaxy Tourist Cruise',
    duration: '3 Weeks',
    image: 'https://picsum.photos/600/800?random=8',
    hint: 'space station window'
  },
];

export default function ExpeditionsSection() {
  return (
    <section id="expeditions" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Featured Expeditions</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Specialized missions for the true adventurer. Are you ready for the challenge?
            </p>
          </div>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent>
            {expeditions.map((exp, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="overflow-hidden h-full group">
                    <CardContent className="relative flex aspect-[3/4] items-end justify-start p-6">
                      <Image
                        src={exp.image}
                        data-ai-hint={exp.hint}
                        alt={`Promotional image for ${exp.title}`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <div className="relative z-10 text-white">
                        <h3 className="font-headline text-2xl font-semibold">{exp.title}</h3>
                        <p className="text-sm text-white/80">{exp.duration}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
