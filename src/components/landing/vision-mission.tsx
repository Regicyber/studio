import { Eye, Goal } from 'lucide-react';

export default function VisionMission() {
  return (
    <section id="vision" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <div className="inline-block rounded-lg bg-secondary p-3 mb-4">
              <Eye className="h-6 w-6 text-secondary-foreground" />
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline text-primary">Our Vision</h2>
            <p className="mt-4 max-w-[500px] text-foreground/80 md:text-xl/relaxed">
              To cultivate a global community deeply connected to African ancestral wisdom, fostering healing, empowerment, and a sustainable future for all.
            </p>
          </div>
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <div className="inline-block rounded-lg bg-secondary p-3 mb-4">
              <Goal className="h-6 w-6 text-secondary-foreground" />
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline text-primary">Our Mission</h2>
            <p className="mt-4 max-w-[500px] text-foreground/80 md:text-xl/relaxed">
              To provide transformative programs and sacred spaces that honor cultural arts, promote holistic well-being, and empower individuals to reclaim their heritage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
