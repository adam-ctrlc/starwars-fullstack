import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAnglesLeft,
  faAngleLeft,
  faAngleRight,
  faAnglesRight,
} from "@fortawesome/free-solid-svg-icons";
import { cn } from "../lib/cn";

export default function Pagination({ basePath, page, totalPages }) {
  const prevPage = Math.max(1, page - 1);
  const nextPage = Math.min(totalPages, page + 1);
  const desktopStart = Math.max(1, Math.min(page - 1, totalPages - 3));
  const desktopEnd = Math.min(totalPages, desktopStart + 3);
  const desktopPages = Array.from(
    { length: desktopEnd - desktopStart + 1 },
    (_, i) => desktopStart + i
  );
  const mobileStart = Math.max(1, Math.min(page - 1, totalPages - 2));
  const mobileEnd = Math.min(totalPages, mobileStart + 2);
  const mobilePages = Array.from(
    { length: mobileEnd - mobileStart + 1 },
    (_, i) => mobileStart + i
  );

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-nowrap items-center justify-center gap-2">
        <Link
          href={`${basePath}?page=1`}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-xs transition sm:h-10 sm:w-10 sm:text-sm",
            page === 1
              ? "pointer-events-none text-slate-600"
              : "text-slate-200 hover:border-amber-200/60"
          )}
        >
          <FontAwesomeIcon icon={faAnglesLeft} className="h-3 w-3" />
        </Link>
        <Link
          href={`${basePath}?page=${prevPage}`}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-xs transition sm:h-10 sm:w-10 sm:text-sm",
            page === 1
              ? "pointer-events-none text-slate-600"
              : "text-slate-200 hover:border-amber-200/60"
          )}
        >
          <FontAwesomeIcon icon={faAngleLeft} className="h-3 w-3" />
        </Link>
        <div className="flex items-center gap-2 sm:hidden">
          {mobilePages.map((pageNumber) => (
            <Link
              key={`m-${pageNumber}`}
              href={`${basePath}?page=${pageNumber}`}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl border text-xs transition sm:h-10 sm:w-10 sm:text-sm",
                pageNumber === page
                  ? "border-amber-200 bg-amber-200 text-slate-950"
                  : "border-white/10 text-slate-200 hover:border-amber-200/60"
              )}
            >
              {pageNumber}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          {desktopPages.map((pageNumber) => (
            <Link
              key={`d-${pageNumber}`}
              href={`${basePath}?page=${pageNumber}`}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-xl border text-xs transition sm:h-10 sm:w-10 sm:text-sm",
                pageNumber === page
                  ? "border-amber-200 bg-amber-200 text-slate-950"
                  : "border-white/10 text-slate-200 hover:border-amber-200/60"
              )}
            >
              {pageNumber}
            </Link>
          ))}
        </div>
        <Link
          href={`${basePath}?page=${nextPage}`}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-xs transition sm:h-10 sm:w-10 sm:text-sm",
            page === totalPages
              ? "pointer-events-none text-slate-600"
              : "text-slate-200 hover:border-amber-200/60"
          )}
        >
          <FontAwesomeIcon icon={faAngleRight} className="h-3 w-3" />
        </Link>
        <Link
          href={`${basePath}?page=${totalPages}`}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-xs transition sm:h-10 sm:w-10 sm:text-sm",
            page === totalPages
              ? "pointer-events-none text-slate-600"
              : "text-slate-200 hover:border-amber-200/60"
          )}
        >
          <FontAwesomeIcon icon={faAnglesRight} className="h-3 w-3" />
        </Link>
      </div>
      <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-400">
        Page {page} of {totalPages}
      </p>
    </div>
  );
}
