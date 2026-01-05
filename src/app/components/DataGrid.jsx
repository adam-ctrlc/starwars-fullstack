"use client";

import Image from "next/image";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";
import { cn } from "../lib/cn";
import { faBookOpen } from "@fortawesome/free-solid-svg-icons";

export default function DataGrid({ items, fields }) {
  const [expanded, setExpanded] = useState(() => new Set());

  const toggle = (key) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  return (
    <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
      {items.map((item, index) => {
        const key = `${item.name ?? item.title}-${index}`;
        const isOpen = expanded.has(key);
        const isLong = item.description && item.description.length > 160;
        const isAboveFold = index === 0;

        return (
          <article
            key={key}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 text-slate-100 shadow-lg backdrop-blur"
          >
            {item.thumbnail ? (
              <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-slate-900/40 shadow-inner">
                <Image
                  src={item.thumbnail}
                  alt={item.name ?? item.title ?? "Card image"}
                  fill
                  className="object-contain"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading={isAboveFold ? "eager" : "lazy"}
                />
              </div>
            ) : (
              <div className="h-44 w-full rounded-2xl border border-white/10 bg-slate-900/60" />
            )}
            <h3 className="mt-5 text-2xl font-semibold">
              {item.name ?? item.title}
            </h3>
            {item.name ? (
              <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/5 bg-white/5 px-3 py-1 text-[0.65rem] uppercase tracking-[0.3em] text-slate-200">
                <FontAwesomeIcon icon={faBookOpen} className="h-3 w-3 text-cyan-200" />
                <a
                  href={`https://en.wikipedia.org/wiki/${encodeURIComponent(item.name)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-200 transition hover:text-cyan-100"
                >
                  Wiki
                </a>
              </div>
            ) : null}
            {item.description ? (
              <div className="mt-3 text-sm text-slate-300">
              <div
                className={cn(
                  "h-24 text-sm text-slate-300",
                  isOpen && isLong && "overflow-y-auto pr-2"
                )}
              >
                <p
                  className={cn(
                    "text-sm text-slate-300",
                    !isLong || isOpen ? "" : "line-clamp-3"
                  )}
                >
                  {item.description}
                </p>
              </div>
                {isLong ? (
                  <button
                    type="button"
                    onClick={() => toggle(key)}
                    className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-cyan-200 transition hover:text-cyan-100"
                  >
                    {isOpen ? "Show less" : "Show more"}
                    <FontAwesomeIcon
                      icon={isOpen ? faChevronUp : faChevronDown}
                      className="h-3 w-3"
                    />
                  </button>
                ) : null}
              </div>
            ) : null}
            {fields.length ? (
              <dl className="mt-4 space-y-2 text-sm text-slate-200">
                {fields.map((field) => (
                  <div key={field.key} className="flex justify-between gap-4">
                    <dt className="text-slate-400">{field.label}</dt>
                    <dd className="text-slate-100">
                      {item[field.key] ?? "Unknown"}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </article>
        );
      })}
    </section>
  );
}
