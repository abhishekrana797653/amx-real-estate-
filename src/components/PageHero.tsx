export function PageHero({
  title,
  subtitle,
  backgroundImage,
}: {
  title: string;
  subtitle: string;
  backgroundImage: string;
}) {
  return (
    <section className="relative h-[55vh] min-h-[380px] flex items-end overflow-hidden bg-[#0A4F3B]">
      <img
        src={backgroundImage}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/30" />
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-20 pb-14 lg:pb-18">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[1px] bg-[#C4A265]" />
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C4A265] font-medium">
            {subtitle}
          </span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
          {title}
        </h1>
      </div>
    </section>
  );
}
