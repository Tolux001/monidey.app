import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={className ?? "brand__mark"} aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none">
        <path
          d="M6.5 23V10.4L16 18l9.5-7.6V23"
          stroke="currentColor"
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 23h7"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
    </span>
  );
}

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label={`${siteConfig.name} home`}>
      <BrandMark />
      <span className="brand__word">
        Moni<span>Dey</span>
      </span>
    </Link>
  );
}
