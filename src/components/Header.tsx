"use client";

/**
 * Site header: logo, main navigation (with the current page marked), resume button,
 * theme toggle and the mobile menu (closes on Escape or after navigating).
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { navigation, site } from "@/content/site";
import styles from "./Header.module.css";
import { CloseIcon, MenuIcon } from "./icons";
import { LogoMark } from "./Logo";
import { ResumeLink } from "./ResumeLink";
import { ThemeToggle } from "./ThemeToggle";

export const isActive = (path: string, href: string) =>
  href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);

  if (open && openedAt !== null && openedAt !== path) {
    setOpen(false);
    setOpenedAt(null);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`site-header ${styles.header}`}>
      <div className={`wrap ${styles.inner}`}>
        <Link
          href="/"
          className={styles.brand}
          aria-label={`${site.name} — home`}
        >
          <LogoMark />
        </Link>

        <nav aria-label="Main" className={styles.nav}>
          <ul role="list">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.navLink}
                  aria-current={isActive(path, item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <span className={styles.resume}>
            <ResumeLink className={`btn btn-resume ${styles.resumeBtn}`} />
          </span>
          <ThemeToggle />
          <button
            ref={btn}
            type="button"
            className={`${styles.iconBtn} ${styles.menuBtn}`}
            aria-expanded={open}
            aria-controls={id}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => {
              setOpen((v) => !v);
              setOpenedAt(path);
            }}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <nav
        id={id}
        className={styles.menu}
        hidden={!open}
        aria-label="Main (mobile)"
      >
        <ul role="list">
          {navigation.map((item, i) => (
            <li key={item.href} style={{ "--i": i } as CSSProperties}>
              <Link
                ref={i === 0 ? first : undefined}
                href={item.href}
                className={styles.menuLink}
                aria-current={isActive(path, item.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.menuFoot}>
          <ResumeLink label="View resume" />
          <p>{site.role}</p>
        </div>
      </nav>
    </header>
  );
}
