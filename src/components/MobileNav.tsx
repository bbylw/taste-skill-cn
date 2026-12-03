import { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import type { NavItem } from '../data/site';

interface Props {
  items: NavItem[];
  github: string;
  currentPath: string;
}

export default function MobileNav({ items, github, currentPath }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const isActive = (href: string) => currentPath === href || currentPath.startsWith(`${href}/`);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? '关闭菜单' : '打开菜单'}
        className="grid size-11 cursor-pointer place-items-center rounded-ctl text-ink transition-colors hover:bg-ink-surface hover:text-on-ink"
      >
        {open ? (
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          >
            <path d="M3 5h18M3 11h18M3 17h18" />
          </svg>
        )}
      </button>

      {open &&
        createPortal(
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-30 bg-black/30"
          />,
          document.body,
        )}

      {open && (
        <>
          <div
            id={panelId}
            className="absolute inset-x-0 top-full z-10 max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-rule bg-ground px-5 pb-5 pt-2 shadow-[0_18px_40px_rgba(0,0,0,0.16)]"
          >
            <ul className="m-0 list-none p-0">
              {items.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="border-b border-rule last:border-b-0">
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className="flex items-baseline justify-between gap-4 py-4"
                    >
                      <span className="flex items-center gap-2.5">
                        {active && (
                          <span
                            aria-hidden="true"
                            className="size-1.5 shrink-0 bg-accent-text"
                          />
                        )}
                        <span className="text-[1.05rem] font-semibold tracking-tight">
                          {item.label}
                        </span>
                      </span>
                      <span className="t-meta text-right">{item.hint}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn btn-ink mt-4 w-full justify-center"
            >
              GitHub 仓库
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </>
      )}
    </div>
  );
}
