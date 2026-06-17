"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import {
  X,
  Heart,
  Maximize2,
  Check,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type { Concept } from "@/lib/concepts";
import { cn } from "@/lib/utils";

// ──────────────────────────────────────────────────────────────────────────
// Paste your Web3Forms public access key here (from https://web3forms.com).
// It is safe to expose this key in client-side code.
const WEB3FORMS_ACCESS_KEY = "c43ccbbd-5723-4c58-be1a-7acbd449696c";
// ──────────────────────────────────────────────────────────────────────────

type SubmitState = "idle" | "submitting" | "success" | "error";

export function ConceptGallery({ concepts }: { concepts: Concept[] }) {
  const [active, setActive] = useState<Concept | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [comments, setComments] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const updateComment = useCallback((id: string, value: string) => {
    setComments((prev) => ({ ...prev, [id]: value }));
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setStatus("submitting");
      setErrorMessage("");

      const shortlisted = concepts.filter((c) => favorites.has(c.id));

      // Build a readable summary for the email body.
      const summaryLines = concepts.map((c) => {
        const picked = favorites.has(c.id) ? "SHORTLISTED" : "not selected";
        const note = comments[c.id]?.trim() || "(no comment)";
        return `${c.number} — ${c.title} [${picked}]\n  Comment: ${note}`;
      });

      const payload: Record<string, string> = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: "IRONGRID Logo Concept Review Client Feedback",
        from_name: "IRONGRID Concept Review",
        shortlisted_count: String(shortlisted.length),
        shortlisted_concepts:
          shortlisted.map((c) => `${c.number} ${c.title}`).join(", ") ||
          "None selected",
        feedback_summary: summaryLines.join("\n\n"),
      };

      // Also include each concept's comment as its own field for easy scanning.
      concepts.forEach((c) => {
        payload[`comment_${c.number}_${c.id}`] = comments[c.id]?.trim() || "";
      });

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          setStatus("success");
          window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth",
          });
        } else {
          setStatus("error");
          setErrorMessage(
            data.message || "Something went wrong. Please try again.",
          );
        }
      } catch {
        setStatus("error");
        setErrorMessage(
          "Network error. Please check your connection and try again.",
        );
      }
    },
    [concepts, favorites, comments],
  );

  if (status === "success") {
    return (
      <section className="mx-auto max-w-2xl px-6 py-24 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-gold/40 bg-gold/10">
          <CheckCircle2 className="size-8 text-gold" />
        </div>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Thank you for your feedback
        </h2>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
          Your concept selections and comments have been submitted successfully.
          Our design team will review your shortlist and follow up with the next
          steps shortly.
        </p>
      </section>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-6xl px-6 py-16 md:py-20"
    >
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            Logo Concepts
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tap the heart to shortlist a concept, leave comments below each,
            then submit your feedback at the bottom.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm">
          <Heart className="size-4 text-gold" fill="currentColor" />
          <span className="text-muted-foreground">Shortlisted:</span>
          <span className="font-semibold text-foreground">
            {favorites.size}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {concepts.map((concept) => (
          <ConceptCard
            key={concept.id}
            concept={concept}
            isFavorite={favorites.has(concept.id)}
            comment={comments[concept.id] || ""}
            onToggleFavorite={() => toggleFavorite(concept.id)}
            onCommentChange={(value) => updateComment(concept.id, value)}
            onExpand={() => setActive(concept)}
          />
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center gap-4 border-t border-border pt-10">
        <p className="text-center text-sm text-muted-foreground">
          {favorites.size > 0
            ? `You have shortlisted ${favorites.size} concept${favorites.size === 1 ? "" : "s"}.`
            : "You haven't shortlisted any concepts yet — you can still submit comments."}
        </p>
        {status === "error" && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-foreground"
          >
            <AlertCircle className="size-4 text-destructive" />
            {errorMessage}
          </div>
        )}
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Submitting…
            </>
          ) : (
            "Submit Feedback"
          )}
        </button>
      </div>

      <Lightbox
        concept={active}
        onClose={() => setActive(null)}
        isFavorite={active ? favorites.has(active.id) : false}
        onToggleFavorite={() => active && toggleFavorite(active.id)}
      />
    </form>
  );
}

function ConceptCard({
  concept,
  isFavorite,
  comment,
  onToggleFavorite,
  onCommentChange,
  onExpand,
}: {
  concept: Concept;
  isFavorite: boolean;
  comment: string;
  onToggleFavorite: () => void;
  onCommentChange: (value: string) => void;
  onExpand: () => void;
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-colors",
        isFavorite ? "border-gold" : "border-border hover:border-gold/50",
      )}
    >
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm text-gold">{concept.number}</span>
          <div>
            <h3 className="text-base font-semibold leading-tight text-foreground">
              {concept.title}
            </h3>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              {concept.category}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleFavorite}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${concept.title} from shortlist`
              : `Add ${concept.title} to shortlist`
          }
          className={cn(
            "flex size-9 items-center justify-center rounded-full border transition-colors",
            isFavorite
              ? "border-gold bg-gold text-primary-foreground"
              : "border-border text-muted-foreground hover:border-gold hover:text-gold",
          )}
        >
          <Heart
            className="size-4"
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      <button
        type="button"
        // onClick={onExpand}
        aria-label={`View ${concept.title} larger`}
        className="relative block w-full" //cursor-zoom-in (optional class to add later)
      >
        <Image
          src={concept.image || "/placeholder.svg"}
          alt={`${concept.title} logo concept for IRONGRID Infrastructure`}
          width={1000}
          height={600}
          className="h-auto w-full"
        />
        {/* <span className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-background/70 text-foreground opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          <Maximize2 className="size-4" />
        </span> */}
        {isFavorite && (
          <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-primary-foreground">
            <Check className="size-3" /> Shortlisted
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col px-5 py-5">
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          {concept.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {concept.notes.map((note) => (
            <li
              key={note}
              className="rounded-full border border-border px-3 py-1 text-xs text-silver"
            >
              {note}
            </li>
          ))}
        </ul>

        <div className="mt-5">
          <label
            htmlFor={`comment-${concept.id}`}
            className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
          >
            Your comments
          </label>
          <textarea
            id={`comment-${concept.id}`}
            value={comment}
            onChange={(e) => onCommentChange(e.target.value)}
            rows={3}
            placeholder={`Share your thoughts on ${concept.title}…`}
            className="w-full resize-y rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>
      </div>
    </article>
  );
}

function Lightbox({
  concept,
  onClose,
  isFavorite,
  onToggleFavorite,
}: {
  concept: Concept | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  useEffect(() => {
    if (!concept) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [concept, onClose]);

  if (!concept) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${concept.title} enlarged preview`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-border bg-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm text-gold">
              {concept.number}
            </span>
            <h3 className="text-base font-semibold text-foreground">
              {concept.title}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleFavorite}
              aria-pressed={isFavorite}
              className={cn(
                "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                isFavorite
                  ? "border-gold bg-gold text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-gold hover:text-gold",
              )}
            >
              <Heart
                className="size-4"
                fill={isFavorite ? "currentColor" : "none"}
              />
              {isFavorite ? "Shortlisted" : "Shortlist"}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
        <div className="overflow-auto">
          <Image
            src={concept.image || "/placeholder.svg"}
            alt={`${concept.title} logo concept for IRONGRID Infrastructure`}
            width={1600}
            height={960}
            className="h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
