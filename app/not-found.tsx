import Link from "next/link";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main
      id="main"
      className="flex min-h-[100svh] items-center justify-center px-5"
    >
      <div className="max-w-xl text-center">
        <p className="font-mono text-eyebrow uppercase text-ink-faint">404</p>
        <h1 className="mt-6 font-display text-display-md font-bold text-ink">
          This page doesn&rsquo;t exist.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-muted">
          The link may be old or mistyped. Everything you&rsquo;re looking for
          is one click away.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href="/" size="lg">
            Back to home
          </Button>
          <Button href="/free-business-analysis" variant="secondary" size="lg">
            Free business analysis
          </Button>
        </div>
      </div>
    </main>
  );
}
