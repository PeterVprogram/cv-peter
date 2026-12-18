import type { Project } from "@/types";
import { buttonVariants } from "@atoms/button";

interface ProjectCardProps extends Omit<Project, "id"> {}

export const ProjectCard = ({ name, description, bannerUrl, ctas, stackTech }: ProjectCardProps) => {
  return (
    <article className="group relative flex flex-col items-center gap-6 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 p-5 backdrop-blur-sm transition-all duration-300 hover:border-sky-400/40 hover:bg-zinc-900/75 hover:shadow-2xl hover:shadow-sky-500/10 md:flex-row md:p-6 md:even:flex-row-reverse">
      {/* Subtle top highlight on hover */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <picture className="relative flex h-52 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-sky-500/10 via-zinc-950/80 to-indigo-500/10 p-4 md:h-56 md:w-80">
        <img
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-1"
          width={320}
          height={220}
          src={bannerUrl}
          alt={`${name} banner`}
          loading="lazy"
        />
      </picture>

      <div className="flex flex-1 flex-col justify-center gap-3 text-left">
        <h3 className="font-space text-xl font-bold tracking-tight text-white transition-colors group-hover:text-sky-300 sm:text-2xl">
          {name}
        </h3>

        <p className="font-varela text-sm leading-relaxed text-zinc-400 sm:text-base">
          {description}
        </p>

        <div className="my-1 flex w-fit flex-wrap items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
          {stackTech.map((techIcon, idx) => (
            <span
              key={idx}
              className="flex items-center justify-center transition-transform duration-200 hover:scale-110"
            >
              {techIcon}
            </span>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap gap-2.5">
          {ctas.map((cta, idx) => (
            <a
              key={idx}
              className={`${buttonVariants({ variant: cta.variant, size: "sm" })} inline-flex gap-2`}
              slot="actions-btn"
              href={cta.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {cta.text}
              {cta.icon}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
};
