import {
  fetchInstagramPosts,
  instagramProfile,
  proxiedInstagramImage,
} from "@/lib/instagram";

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm11 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
    </svg>
  );
}

export async function InstagramFeedSection() {
  const posts = await fetchInstagramPosts(12);

  return (
    <section
      id="instagram"
      className="ym-section border-t border-line bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-[10px] font-bold tracking-[0.14em] text-brand uppercase">
              Social
            </p>
            <h2 className="mt-2 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
              Follow Us on Instagram
            </h2>
            <p className="mt-2 text-xs text-muted sm:text-sm">
              Latest from {instagramProfile.handle} — real posts from AIMIL
              Animal Health.
            </p>
          </div>
          <a
            href={instagramProfile.href}
            target="_blank"
            rel="noopener noreferrer"
            className="ym-btn ym-touch-target inline-flex w-fit items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-bold text-white transition hover:bg-brand-deep"
          >
            <InstagramGlyph className="size-4" />
            {instagramProfile.handle}
          </a>
        </div>

        {posts.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
            {posts.map((post) => (
              <a
                key={post.id}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-surface-soft"
              >
                <img
                  src={proxiedInstagramImage(post.image)}
                  alt={post.alt}
                  className="absolute inset-0 h-full w-full object-cover object-center transition duration-300 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                {post.isVideo ? (
                  <span className="absolute top-2 left-2 rounded bg-black/55 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
                    Video
                  </span>
                ) : null}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-0 transition group-hover:opacity-100"
                  aria-hidden
                />
                {post.caption ? (
                  <p className="absolute inset-x-0 bottom-0 line-clamp-3 p-2.5 text-[11px] leading-snug font-medium text-white opacity-0 transition group-hover:opacity-100 sm:p-3 sm:text-xs">
                    {post.caption}
                  </p>
                ) : null}
                <span className="absolute top-2 right-2 inline-flex size-7 items-center justify-center rounded-full bg-white/90 text-brand opacity-0 shadow transition group-hover:opacity-100">
                  <InstagramGlyph className="size-3.5" />
                </span>
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-line bg-surface-soft px-6 py-12 text-center">
            <p className="text-sm text-muted">
              Instagram posts couldn&apos;t be loaded right now.{" "}
              <a
                href={instagramProfile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand underline-offset-2 hover:underline"
              >
                View {instagramProfile.handle} on Instagram
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
