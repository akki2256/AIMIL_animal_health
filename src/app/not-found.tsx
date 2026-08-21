import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-xs font-semibold tracking-[0.18em] text-brand-soft uppercase">
        404
      </p>
      <h1 className="font-display mt-3 text-3xl font-semibold text-brand-deep">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-muted">
        The page you&apos;re looking for doesn&apos;t exist in this sample
        storefront.
      </p>
      <Link
        href="/"
        className="ym-btn ym-touch-target mt-8 inline-flex items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-white"
      >
        Back to home
      </Link>
    </div>
  );
}
