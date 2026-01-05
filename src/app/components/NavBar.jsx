"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faXmark,
  faHouse,
  faUser,
  faUsers,
  faGlobe,
  faCar,
  faRobot,
  faPaw,
} from "@fortawesome/free-solid-svg-icons";

const links = [
  { href: "/", label: "Home", icon: faHouse },
  { href: "/people", label: "People", icon: faUser },
  { href: "/organizations", label: "Organizations", icon: faUsers },
  { href: "/locations", label: "Locations", icon: faGlobe },
  { href: "/vehicles", label: "Vehicles", icon: faCar },
  { href: "/species", label: "Species", icon: faUsers },
  { href: "/droids", label: "Droids", icon: faRobot },
  { href: "/creatures", label: "Creatures", icon: faPaw },
];

function NavLinks({ onNavigate }) {
  const pathname = usePathname();

  return (
    <div className="mt-6 flex flex-col gap-5">
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={`flex items-center gap-4 text-sm uppercase tracking-[0.3em] transition ${
              isActive ? "text-amber-200" : "text-slate-300 hover:text-white"
            }`}
          >
            <FontAwesomeIcon icon={link.icon} className="h-5 w-5" />
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-5 text-slate-300 shadow-xl backdrop-blur lg:hidden">
        <Link
          href="/"
          className="text-cyan-300 text-base font-semibold uppercase tracking-[0.3em]"
        >
          Holocron Vault
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl border border-white/10 px-4 py-2 text-slate-200"
          aria-label="Open navigation"
        >
          <FontAwesomeIcon icon={faBars} className="h-5 w-5" />
        </button>
      </div>
      {open ? (
        <div className="fixed inset-0 z-40 bg-slate-950/80 lg:hidden">
          <div className="absolute left-4 right-4 top-6 rounded-3xl border border-white/10 bg-slate-900/90 p-7 text-slate-200 shadow-2xl backdrop-blur">
            <div className="flex items-center justify-between">
              <Link
                href="/"
                className="text-cyan-300 text-base font-semibold uppercase tracking-[0.3em]"
              >
                Holocron Vault
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10"
                aria-label="Close navigation"
              >
                <FontAwesomeIcon icon={faXmark} className="h-5 w-5" />
              </button>
            </div>
            <NavLinks onNavigate={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
      <nav className="fixed left-6 top-24 hidden w-72 rounded-3xl border border-white/10 bg-slate-900/70 p-7 text-sm uppercase tracking-[0.3em] text-slate-300 shadow-xl backdrop-blur lg:block lg:ml-4">
        <Link href="/" className="text-cyan-300 text-base font-semibold">
          Holocron Vault
        </Link>
        <NavLinks />
      </nav>
    </>
  );
}
