import Image from "next/image";
import Link from "next/link";

export default function CategoryCard({ title, description, href, image }) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-cyan-300/40"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-cyan-500/10 opacity-0 transition group-hover:opacity-100" />
      <div className="relative space-y-3">
        <div className="relative h-40 w-full overflow-hidden rounded-2xl shadow-inner">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
        </div>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <p className="text-sm text-slate-300">{description}</p>
        <span className="text-xs uppercase tracking-[0.3em] text-cyan-200">
          Explore
        </span>
      </div>
    </Link>
  );
}
