import Link from "next/link";
import { aimilContact, disclaimer, footerLinks } from "@/lib/aimil-contact";
import { Logo } from "./Logo";

type IconProps = { className?: string };

function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.02H7.9v-2.91h2.4V9.84c0-2.37 1.41-3.68 3.57-3.68 1.03 0 2.12.18 2.12.18v2.33h-1.2c-1.18 0-1.55.73-1.55 1.48v1.78h2.64l-.42 2.91h-2.22V22c4.78-.75 8.44-4.91 8.44-9.93z" />
    </svg>
  );
}

function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm11 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
    </svg>
  );
}

function YoutubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.75 15.5v-7l6.2 3.5-6.2 3.5z" />
    </svg>
  );
}

const socialIcons = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  YouTube: YoutubeIcon,
} as const;

export function SiteFooter() {
  return (
    <footer className="mb-20 border-t border-line bg-[#111111] text-white md:mb-0">
      <div className="border-b border-white/10 px-4 py-5 sm:px-6 lg:px-8">
        <p className="mx-auto max-w-7xl text-[11px] leading-relaxed text-white/45 sm:text-xs">
          {disclaimer}
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex flex-col gap-5 border-b border-white/10 pb-10 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <div className="inline-flex shrink-0 items-center rounded-md bg-white px-3 py-2">
              <Logo height={40} />
            </div>
            <p className="max-w-sm text-sm leading-snug text-white/60 sm:leading-relaxed">
              Sign up for offers — wild news, invitations and good karma treats
              for pet parents.
            </p>
          </div>
          <form className="flex w-full max-w-md shrink-0 items-stretch gap-2 lg:ml-auto">
            <input
              type="email"
              placeholder="Email address"
              className="h-11 min-w-0 flex-1 rounded-md border border-white/20 bg-white/5 px-3 text-sm outline-none placeholder:text-white/40 focus:border-accent"
              aria-label="Email"
            />
            <button
              type="button"
              className="ym-btn h-11 shrink-0 rounded-md bg-promo px-5 text-xs font-extrabold text-promo-text uppercase"
            >
              Sign Up
            </button>
          </form>
        </div>

        <div className="grid gap-10 pt-10 sm:grid-cols-2 lg:grid-cols-5">
          {(
            [
              ["Categories", footerLinks.categories],
              ["Customer Services", footerLinks.customer],
              ["Terms & Condition", footerLinks.legal],
              ["About", footerLinks.about],
            ] as const
          ).map(([title, links]) => (
            <div key={title}>
              <p className="text-xs font-bold tracking-[0.08em] text-white uppercase">
                {title}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/55">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-xs font-bold tracking-[0.08em] text-white uppercase">
              Get in touch
            </p>
            <div className="mt-4 space-y-1.5 text-sm text-white/55">
              <p className="font-medium text-white/85">{aimilContact.legalName}</p>
              {aimilContact.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="pt-2">
                <a href={aimilContact.phoneHref} className="hover:text-accent">
                  {aimilContact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${aimilContact.email}`}
                  className="hover:text-accent"
                >
                  {aimilContact.email}
                </a>
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              {aimilContact.social.map((item) => {
                const Icon = socialIcons[item.label];
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="inline-flex size-9 items-center justify-center rounded-md border border-white/15 text-white/70 transition hover:border-accent hover:bg-white/5 hover:text-accent"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/40 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} {aimilContact.legalName}. All Rights
        Reserved.
      </div>
    </footer>
  );
}
