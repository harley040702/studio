import { Card, CardContent, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const destinations = [
  {
    name: 'Mars: The Red Frontier',
    description: 'Walk on the rusty soil and witness the crimson sunsets of our celestial neighbor.',
    image: 'https://picsum.photos/600/400?random=1',
    hint: 'red planet'
  },
  {
    name: 'Kepler-186f: Earth\'s Cousin',
    description: 'Experience a world with Earth-like qualities in the habitable zone of a distant star.',
    image: 'https://picsum.photos/600/400?random=2',
    hint: 'earth-like planet'
  },
  {
    name: 'Titan: A Moon of Mysteries',
    description: 'Sail the methane seas and explore the unique, nitrogen-rich atmosphere of Saturn\'s largest moon.',
    image: 'https://picsum.photos/600/400?random=3',
    hint: 'icy moon'
  },
];

export default function DestinationsSection() {
  return (
    <section id="destinations" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Popular Destinations</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              From our own solar system to galaxies far, far away, choose the adventure of a lifetime.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {destinations.map((dest) => (
            <Card key={dest.name} className="transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/20 overflow-hidden">
              <CardContent className="p-0">
                <Image
                  src={dest.image}
                  data-ai-hint={dest.hint}
                  alt={`An artist's impression of ${dest.name}`}
                  width={600}
                  height={400}
                  className="h-56 w-full object-cover"
                />
                <div className="p-6">
                  <CardTitle className="font-headline text-xl font-bold">{dest.name}</CardTitle>
                  <p className="mt-2 text-muted-foreground">{dest.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
