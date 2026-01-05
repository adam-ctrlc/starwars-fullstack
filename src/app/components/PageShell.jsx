import NavBar from "./NavBar";

export default function PageShell({ title, subtitle, hideHeader, children }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 left-1/3 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-amber-400/10 blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.2),_transparent_60%)]" />
        <div className="absolute inset-0 opacity-70">
          <div className="starfield absolute inset-0 bg-[radial-gradient(circle,_rgba(248,250,252,0.15)_1px,_transparent_1px)] bg-[length:32px_32px]" />
          <div className="starfield-slow absolute inset-0 bg-[radial-gradient(circle,_rgba(59,130,246,0.2)_1px,_transparent_1px)] bg-[length:120px_120px]" />
        </div>
        <div className="galaxy-sheen absolute inset-0 opacity-90">
          <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-indigo-500/25 blur-[180px]" />
          <div className="absolute right-10 top-1/3 h-[26rem] w-[26rem] rounded-full bg-fuchsia-400/25 blur-[200px]" />
          <div className="absolute bottom-0 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-cyan-400/25 blur-[240px]" />
          <div className="absolute bottom-10 right-1/3 h-72 w-72 rounded-full bg-amber-300/10 blur-[180px]" />
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-16 pt-10 sm:px-10">
        <div className="flex flex-col gap-10 lg:flex-row">
          <aside className="lg:w-72 lg:shrink-0">
            <NavBar />
          </aside>
          <div className="flex min-w-0 flex-1 flex-col gap-8">
            {!hideHeader ? (
              <header className="space-y-4 text-center sm:text-left">
                <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
                {subtitle ? (
                  <p className="mx-auto max-w-2xl text-sm text-slate-300 sm:mx-0 sm:text-base">
                    {subtitle}
                  </p>
                ) : null}
              </header>
            ) : null}
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
