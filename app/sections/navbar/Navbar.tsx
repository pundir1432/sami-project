"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuMenu, LuX } from "react-icons/lu";
import "./page.css";

interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "What Sami does", href: "#what-sami-does" },
  { label: "Old way vs Sami", href: "#old-way-vs-sami" },
  { label: "Cold email", href: "#cold-email" },
  { label: "Packages", href: "#packages", badge: "PILOT" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-section position-fixed top-0 start-0 end-0 px-3 px-lg-4 pt-3">
      <div className="sami-navbar-container mx-auto">
        <nav
          className="sami-navbar-pill d-flex align-items-center justify-content-between gap-3 border rounded-4 py-2 pe-2 ps-3 ps-lg-4"
          aria-label="Main navigation"
        >
          {/* Left: Brand Logo */}
          <Link
            href="/"
            className="d-inline-flex align-items-center flex-shrink-0 text-decoration-none"
            onClick={closeMenu}
          >
            {/* Desktop Logo */}
            <Image
              src="/assets/samilogo.svg"
              alt="Sami"
              width={90}
              height={30}
              priority
              className="sami-navbar-logo d-none d-lg-block"
            />
            {/* Mobile Logo (Footer lockup style with dark wordmark) */}
            <Image
              src="/assets/Box.svg"
              alt="Sami"
              width={90}
              height={30}
              priority
              className="sami-navbar-logo-mobile d-block d-lg-none"
            />
          </Link>

          {/* Center: Desktop Navigation Links */}
          <ul className="d-none d-lg-flex align-items-center gap-4 list-unstyled mb-0">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="sami-navbar-link d-inline-flex align-items-center gap-2 text-decoration-none text-nowrap fw-medium"
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="sami-navbar-badge d-inline-flex align-items-center justify-content-center fw-bold text-uppercase font-monospace">
                      {item.badge}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Desktop Action Buttons */}
          <div className="d-none d-lg-flex align-items-center gap-2 flex-shrink-0">
            <a
              href="#sign-in"
              className="btn sami-btn-signin rounded-3 fw-semibold text-nowrap px-3 py-2"
            >
              Sign in
            </a>
            <a
              href="#free-sample"
              className="btn sami-btn-sample rounded-3 fw-semibold text-nowrap px-3 py-2"
            >
              Get free sample
            </a>
          </div>

          {/* Right: Mobile Action + Menu Button */}
          <div className="d-flex d-lg-none align-items-center gap-2 flex-shrink-0">
            <a
              href="#free-sample"
              className="btn sami-btn-sample-mobile rounded-3 fw-semibold text-nowrap px-3 py-2"
              onClick={closeMenu}
            >
              Free sample
            </a>
            <button
              type="button"
              className="btn sami-menu-toggle d-inline-flex align-items-center justify-content-center p-0 rounded-3"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="sami-mobile-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <LuX size={20} /> : <LuMenu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div
            id="sami-mobile-drawer"
            className="sami-mobile-drawer d-lg-none mt-2 p-3 border rounded-4"
          >
            <ul className="d-flex flex-column gap-1 list-unstyled mb-0">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="sami-mobile-link d-flex align-items-center justify-content-between py-2 px-1 text-decoration-none fw-medium"
                    onClick={closeMenu}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="sami-navbar-badge d-inline-flex align-items-center justify-content-center fw-bold text-uppercase font-monospace">
                        {item.badge}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 pt-1">
              <a
                href="#sign-in"
                className="btn sami-btn-signin w-100 rounded-3 fw-semibold py-2"
                onClick={closeMenu}
              >
                Sign in
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
