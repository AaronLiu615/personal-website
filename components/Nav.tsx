"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/writing", label: "Writing" },
  { href: "/photography", label: "Photography" },
  { href: "/experience", label: "Experience" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center justify-between py-8 px-6 md:px-12 max-w-3xl mx-auto w-full">
      <Link
        href="/"
        className="text-sm font-medium"
        style={{ color: pathname === "/" ? "var(--fg)" : "var(--fg-muted)" }}
      >
        Aaron Liu
      </Link>
      <div className="flex gap-6">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="text-sm"
            style={{
              color: pathname.startsWith(href) ? "var(--fg)" : "var(--fg-muted)",
            }}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
