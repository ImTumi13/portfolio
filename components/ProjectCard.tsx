import Link from "next/link";

interface ProjectCardProps {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  index?: number;
}

export default function ProjectCard({
  slug,
  title,
  category,
  description,
  image,
  index = 0,
}: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="group block fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <article className="card-soft overflow-hidden h-full flex flex-col">
        {/* Cover */}
        <div className="relative aspect-[16/10] overflow-hidden bg-bg-elev">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500"
          />
        </div>

        {/* Body */}
        <div className="p-6 flex-1 flex flex-col gap-3">
          <p className="eyebrow">{category}</p>
          <h3 className="font-serif-display text-[26px] leading-tight text-white">
            {title}
          </h3>
          <p className="text-muted text-[14px] leading-relaxed">
            {description}
          </p>

          <div className="mt-auto pt-4 flex items-center gap-2 text-[12px] text-muted group-hover:text-white transition-colors">
            <span className="font-mono-label !text-[10px] !text-muted-2 group-hover:!text-white">
              View Project
            </span>
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}