"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { Container } from "./Container";
import { Logo } from "@/components/ui/Logo";
import { CartIcon } from "@/components/ui/CartIcon";
import { AccountButton } from "@/components/ui/AccountButton";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Products", href: "/products/neurodrive" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <line x1="3" y1="3" x2="15" y2="15" />
          <line x1="15" y1="3" x2="3" y2="15" />
        </>
      ) : (
        <>
          <line x1="2" y1="5" x2="16" y2="5" />
          <line x1="2" y1="9" x2="16" y2="9" />
          <line x1="2" y1="13" x2="16" y2="13" />
        </>
      )}
    </svg>
  );
}

export function NavBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Don't pull people out of the purchase flow they're already in
  const showCta = !pathname.startsWith("/checkout") && !pathname.startsWith("/cart");

  return (
    <header className="sticky top-0 z-50 pt-3 md:pt-4">
      <Container size="wide">
        <div className="rounded-card border border-border bg-tile/85 backdrop-blur-md">
          <div className="flex h-14 items-center justify-between gap-4 pl-4 pr-2 md:pl-5">
            <Link href="/" className="shrink-0">
              <Logo />
            </Link>

            {/* Desktop nav — hidden below md */}
            <nav className="hidden md:flex items-center gap-7">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="font-sans text-[14px] text-secondary transition-colors hover:text-primary"
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* Desktop right — hidden below md */}
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <ThemeToggle />
              <AccountButton />
              <CartIcon />
              {showCta && (
                <Button href="/products/neurodrive" size="sm" className="ml-2">
                  {"Order now →"}
                </Button>
              )}
            </div>

            {/* Mobile right — always visible, outside hamburger */}
            <div className="flex md:hidden items-center gap-1 shrink-0">
              <ThemeToggle />
              <AccountButton />
              <CartIcon />
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="flex h-11 w-11 items-center justify-center rounded-control text-secondary transition-colors hover:text-primary"
              >
                <HamburgerIcon open={open} />
              </button>
            </div>
          </div>

          {/* Mobile panel — nav links only */}
          {open && (
            <nav className="md:hidden border-t border-border" aria-label="Mobile navigation">
              <div className="flex flex-col gap-1 px-4 py-4">
                {NAV_LINKS.map(({ label, href }) => (
                  <Link
                    key={label}
                    href={href}
                    onClick={() => setOpen(false)}
                    className="py-2.5 font-sans text-[15px] text-secondary transition-colors hover:text-primary"
                  >
                    {label}
                  </Link>
                ))}
                {showCta && (
                  <Button href="/products/neurodrive" className="mt-3" onClick={() => setOpen(false)}>
                    {"Order NeuroDrive →"}
                  </Button>
                )}
              </div>
            </nav>
          )}
        </div>
      </Container>
    </header>
  );
}
