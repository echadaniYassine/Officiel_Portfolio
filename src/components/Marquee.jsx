const words = ["React", "Laravel", "SpringBoot", "WordPress", "Tailwind", "MongoDB", "MySQL", "Next.js"];

const row = words.map((w, i) => (
  <li key={w} className="flex items-center gap-10 md:gap-14">
    <span
      className={`font-display text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-none tracking-tight ${
        i % 2 ? "text-outline" : ""
      }`}
    >
      {w}
    </span>
    <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-sun" />
  </li>
));

export default function Marquee() {
  return (
    <div className="marquee overflow-hidden py-6" aria-hidden="true">
      <div className="marquee-track flex w-max">
        <ul className="flex shrink-0 gap-10 pr-10 md:gap-14 md:pr-14">{row}</ul>
        <ul className="flex shrink-0 gap-10 pr-10 md:gap-14 md:pr-14">{row}</ul>
      </div>
    </div>
  );
}