export function PresentationFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="h-px w-16 bg-gold" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground">
              Nexa Web Development Pty Ltd
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Preliminary Designs Only
            </p>
          </div>
          <p className="max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground">
            Once you have shortlisted your preferred concepts, simply share your
            selections and we will refine the chosen direction into a complete
            brand package.
          </p>
          <p className="text-xs text-muted-foreground">
            Confidential prepared for client review only.
          </p>
        </div>
      </div>
    </footer>
  );
}
