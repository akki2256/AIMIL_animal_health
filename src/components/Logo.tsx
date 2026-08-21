import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  /** Max height in px for the image */
  height?: number;
  priority?: boolean;
  onClick?: () => void;
};

export function Logo({
  className = "",
  height = 48,
  priority = false,
  onClick,
}: LogoProps) {
  // Intrinsic-ish ratio for AIMIL + SINCE 1984 wordmark
  const width = Math.round(height * 2.4);

  return (
    <Link
      href="/"
      onClick={onClick}
      className={`inline-flex items-center ${className}`}
      aria-label="AIMIL — Since 1984"
    >
      <Image
        src="/logo/aimil-logo.png"
        alt="AIMIL Since 1984"
        width={width}
        height={height}
        priority={priority}
        className="h-auto w-auto object-contain"
        style={{ maxHeight: height }}
      />
    </Link>
  );
}
