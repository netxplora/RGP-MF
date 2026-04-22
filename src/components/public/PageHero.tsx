interface PageHeroProps {
  title: string;
  description: string;
  image: string;
}

export function PageHero({ title, description, image }: PageHeroProps) {
  return (
    <section className="relative h-[320px] md:h-[400px] flex items-center overflow-hidden">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={800}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
      <div className="container relative z-10">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">{title}</h1>
        <p className="text-lg text-white/80 max-w-2xl">{description}</p>
      </div>
    </section>
  );
}
