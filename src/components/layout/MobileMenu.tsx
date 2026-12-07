"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { navSections } from "@/data/navigation";
import { useMounted } from "@/hooks/useMounted";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { NavLink } from "./NavLink";
import { ThemeToggle } from "./ThemeToggle";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Full-screen navigation for small screens: focus trap, Esc to close, focus restored. */
export function MobileMenu({ activeSection }: { activeSection: string | null }) {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const mounted = useMounted();

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !panel) return;

      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  // Close if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    if (!open) return;
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [open]);

  const offset = reduceMotion ? 0 : -8;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={t("openMenu")}
        className="rounded-button text-foreground hover:bg-foreground/5 inline-flex size-9 items-center justify-center transition-colors duration-200 md:hidden"
      >
        <Menu aria-hidden="true" className="size-5" strokeWidth={1.5} />
      </button>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <motion.div
                  ref={panelRef}
                  id="mobile-menu"
                  role="dialog"
                  aria-modal="true"
                  aria-label={t("menu")}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                  className="bg-background fixed inset-0 z-50 flex flex-col md:hidden"
                >
                  <div className="h-nav border-border flex items-center justify-between border-b px-6">
                    <Logo onNavigate={() => setOpen(false)} />
                    <button
                      type="button"
                      onClick={close}
                      aria-label={t("closeMenu")}
                      className="rounded-button text-foreground hover:bg-foreground/5 inline-flex size-9 items-center justify-center transition-colors duration-200"
                    >
                      <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
                    </button>
                  </div>

                  <nav aria-label={t("label")} className="flex-1 px-6 pt-10">
                    <ul className="flex flex-col gap-2">
                      {navSections.map((section, i) => (
                        <motion.li
                          key={section.id}
                          initial={{ opacity: 0, y: offset }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.04 * i + 0.05,
                            duration: 0.3,
                            ease: [0.2, 0, 0, 1],
                          }}
                        >
                          <NavLink
                            sectionId={section.id}
                            label={t(section.labelKey)}
                            active={activeSection === section.id}
                            onNavigate={() => setOpen(false)}
                            className="flex items-baseline gap-4 py-2 text-3xl font-medium tracking-[-0.03em]"
                          />
                        </motion.li>
                      ))}
                    </ul>
                  </nav>

                  <div className="border-border flex items-center justify-between border-t px-6 py-4">
                    <LanguageSwitcher />
                    <ThemeToggle />
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
