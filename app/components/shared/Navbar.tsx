"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Logo from "../Logo";

const NAV_LINKS = [
  { href: "/#how-it-works", label: "How it Works" },
  { href: "/#programs", label: "Programs" },
  { href: "/about", label: "About" },
  { href: "/affiliate", label: "Affiliate" },
  { href: "/academy", label: "Academy" },
];

interface NavbarProps {
  position?: "fixed" | "absolute" | "relative" | "sticky";
  theme?: "dark" | "light";
}

export default function Navbar({
  position = "fixed",
  theme = "dark",
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [currentHash, setCurrentHash] = useState("");

  useEffect(() => {
    setCurrentHash(window.location.hash);
    const onHashChange = () => setCurrentHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const isActive = (href: string) => {
    if (href.includes("#")) {
      const [pathPart, hashPart] = href.split("#");
      return pathname === pathPart && currentHash === `#${hashPart}`;
    }
    return pathname === href;
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Although theme is passed, the request specifies matching the "correct" Navbar which is dark.
  // We'll default to the dark styling requested but respect the prop if strictly needed,
  // though for now we stick to the requested design variables.

  const isLight = theme === "light";

  return (
    <>
      <nav
        className={`${position} top-0 z-50 w-full transition-colors duration-300 ${isLight
          ? "bg-white text-black border-b border-[#E5E5E5]"
          : "bg-black text-white"
          }`}
      >
        <div className="relative w-full h-[60px] lg:h-[88px] px-[20px] py-[20px] lg:px-[40px] lg:py-[25px] xl:px-[124px] xl:py-[25px] flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center z-50 relative min-w-0">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className={`${isLight ? "text-black" : "text-white"
                } inline-flex items-center min-w-0`}
            >
              <Logo />
            </Link>
          </div>

          {/* Desktop Group */}
          <div className="hidden xl:flex items-center gap-[60px] min-w-0">
            {/* Navigation Links */}
            <div className="flex items-center gap-[30px] flex-nowrap min-w-0 font-medium text-[16px] leading-none tracking-[0.32px]">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    if (link.href.includes("#")) {
                      setCurrentHash(`#${link.href.split("#")[1]}`);
                    }
                  }}
                  className={`transition-colors hover:text-[var(--olive-100)] whitespace-nowrap shrink-0 ${isActive(link.href)
                    ? "text-[var(--olive-100)]"
                    : isLight
                      ? "text-black"
                      : "text-white"
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <Link
              href="/login"
              className="flex items-center justify-center px-[36px] py-[12px] rounded-full bg-[var(--olive-100)] border border-[var(--olive-100)] text-[var(--black-100)] font-semibold text-[14px] tracking-[0.28px] whitespace-nowrap leading-none shrink-0 hover:opacity-90 transition-opacity"
            >
              Log in
            </Link>
          </div>

          {/* Tablet Group */}
          <div className="hidden lg:flex xl:hidden items-center gap-[40px] shrink-0">
            <Link
              href="/login"
              className="flex items-center justify-center px-[36px] py-[12px] rounded-full bg-[var(--olive-100)] border border-[var(--olive-100)] text-[var(--black-100)] font-semibold text-[14px] tracking-[0.28px] whitespace-nowrap leading-none shrink-0 hover:opacity-90 transition-opacity"
            >
              Log in
            </Link>

            <button
              className={`w-[36px] h-[36px] flex items-center justify-center z-50 focus:outline-none ${isOpen
                ? "text-white"
                : isLight
                  ? "text-black"
                  : "text-[var(--olive-100)]"
                }`}
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="26" y1="10" x2="10" y2="26"></line>
                  <line x1="10" y1="10" x2="26" y2="26"></line>
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="8" y1="11" x2="28" y2="11"></line>
                  <line x1="8" y1="18" x2="28" y2="18"></line>
                  <line x1="8" y1="25" x2="28" y2="25"></line>
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`lg:hidden w-[16px] h-[16px] flex items-center justify-center z-50 focus:outline-none ${isOpen
              ? "text-white"
              : isLight
                ? "text-black"
                : "text-[var(--olive-100)]"
              }`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="4" x2="4" y2="12"></line>
                <line x1="4" y1="4" x2="12" y2="12"></line>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 16 16"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 4h10M3 8h10M3 12h10"
                />
              </svg>
            )}
          </button>

          {/* Mobile Menu Overlay */}
          <div
            className={`absolute inset-0 w-screen h-screen z-40 flex flex-col items-center justify-center transition-opacity duration-300 xl:hidden ${isOpen
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
              } ${isLight ? "bg-white" : "bg-black"}`}
          >
            <nav className="flex flex-col items-center gap-8 text-[20px] font-medium font-sans">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${isActive(link.href)
                      ? "text-[var(--olive-100)]"
                      : isLight
                        ? "text-black"
                        : "text-white"
                    } hover:text-[var(--olive-100)] transition-colors whitespace-nowrap`}
                  onClick={() => {
                    setIsOpen(false);
                    if (link.href.includes("#")) {
                      setCurrentHash(`#${link.href.split("#")[1]}`);
                    }
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/login"
                className="bg-[var(--olive-100)] text-[var(--black-100)] px-[48px] py-[16px] rounded-full font-bold text-[16px] whitespace-nowrap leading-none hover:opacity-90 transition-opacity font-display mt-4"
                onClick={() => setIsOpen(false)}
              >
                Log in
              </Link>
            </nav>
          </div>
        </div>
      </nav>
      {/* Spacer for fixed navbar to prevent content overlap */}
      {position === "fixed" && (
        <div className="w-full h-[60px] lg:h-[88px]" aria-hidden="true" />
      )}
    </>
  );
}
