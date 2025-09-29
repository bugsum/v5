import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <div className="mx-auto w-full max-w-2xl space-y-10 text-center">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-primary text-8xl font-extrabold sm:text-9xl lg:text-[12rem]">
            404
          </h1>
          <h2 className="text-foreground text-2xl font-semibold sm:text-3xl">
            Page Not Found
          </h2>
          <p className="text-muted-foreground mx-auto max-w-lg text-base sm:text-lg">
            The page you&apos;re looking for doesn&apos;t exist or may have been
            moved. Try navigating back or exploring the portfolio.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <Link
            href="/"
            className="bg-primary text-primary-foreground group hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-medium shadow transition-colors"
          >
            <ArrowLeft className="h-4 w-4 duration-300 group-hover:-translate-x-1" />
            Go Home
          </Link>

          <Link
            href="/portfolio"
            className="text-foreground hover:bg-muted inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-medium transition"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
