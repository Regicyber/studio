import { ScrollText, HeartHandshake, Palette, Leaf, Sparkles, BriefcaseBusiness } from 'lucide-react';

const pillars = [
  {
    icon: ScrollText,
    title: 'Ancestral Wisdom',
    description: 'Unearthing and preserving ancient knowledge for modern challenges.',
  },
  {
    icon: HeartHandshake,
    title: 'Community Healing',
    description: 'Fostering collective healing through shared experiences and support.',
  },
  {
    icon: Palette,
    title: 'Cultural Arts',
    description: 'Celebrating African heritage through music, dance, and visual arts.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Living',
    description: 'Promoting harmony with nature through eco-friendly practices.',
  },
  {
    icon: Sparkles,
    title: 'Spiritual Growth',
    description: 'Guiding personal journeys of self-discovery and spiritual enlightenment.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Economic Empowerment',
    description: 'Building sustainable livelihoods through entrepreneurship and skill-building.',
  },
];

export default function CorePillars() {
  return (
    <section id="pillars" className="w-full py-12 md:py-24 lg:py-32 bg-black">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary">Our Core Pillars</h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Six foundational principles guide our work, weaving together the threads of heritage, healing, and holistic growth.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="grid gap-2 text-center">
              <div className="flex justify-center items-center mb-4">
                 <pillar.icon className="h-10 w-10 text-primary" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold font-headline">{pillar.title}</h3>
              <p className="text-sm text-foreground/70">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
