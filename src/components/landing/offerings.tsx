const offerings = [
  'Ancestral Storytelling Workshops',
  'Community Healing Circles & Rituals',
  'African Drumming & Dance Classes',
  'Herbal Medicine & Natural Living Courses',
  'Youth Mentorship Programs',
  'Cultural Immersion Retreats',
];

const BulletIcon = () => (
  <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="mr-4 h-5 w-5 shrink-0 text-primary">
    <path d="M8 0L13.856 4.144L8 16L2.144 4.144L8 0Z" transform="rotate(90 8 8)" />
  </svg>
);


export default function Offerings() {
  return (
    <section id="offerings" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/10">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline text-primary">
            Our Offerings
          </h2>
          <p className="mx-auto max-w-[600px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Engage with our diverse programs designed to awaken the spirit and strengthen community bonds.
          </p>
        </div>
        <div className="mx-auto max-w-md w-full">
          <ul className="space-y-4 text-left">
            {offerings.map((offering) => (
              <li key={offering} className="flex items-center text-lg">
                <BulletIcon />
                <span>{offering}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
