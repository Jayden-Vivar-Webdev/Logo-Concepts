export function PresentationHeader() {
  return (
    <header className="relative overflow-hidden border-b border-border">
      {/* subtle gold top accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="flex flex-col items-center text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Logo Concept Ideas
          </span>

          <h1 className="text-balance font-sans text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-6xl">
            Nexa Web Developement
          </h1>

          <p className="mt-4 text-sm font-medium uppercase tracking-[0.3em] text-silver md:text-base">
            Pty Ltd
          </p>

          <div className="mt-8 h-px w-16 bg-gold" />

          <p className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Thank you for reviewing this collection of logo concepts prepared
            for your consideration. Each direction explores a distinct framing
            and finish, please browse the options below and let us know which
            concepts resonate most with your vision for the business.
          </p>

          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Preliminary concepts only
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </header>
  );
}
