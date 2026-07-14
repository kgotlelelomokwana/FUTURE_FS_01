import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onHome = pathname === "/";
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!onHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [onHome]);

  const handleSectionClick = (e: React.MouseEvent, id: string) => {
    if (!onHome) return; // let Link navigate to "/#id"
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
      setActive(id);
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-background/80 border-b border-border">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="font-bold text-lg tracking-tight">
          Kgotlelelo Mokwana
        </Link>
        <ul className="flex items-center gap-1 sm:gap-2 text-sm">
          {sections.map((s) => {
            const isActive = onHome && active === s.id;
            return (
              <li key={s.id}>
                <Link
                  to="/"
                  hash={s.id}
                  onClick={(e) => handleSectionClick(e, s.id)}
                  className={`px-3 py-2 rounded-md transition-colors ${
                    isActive
                      ? "text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              to="/resume"
              activeProps={{ className: "text-primary font-semibold" }}
              inactiveProps={{ className: "text-muted-foreground hover:text-foreground" }}
              className="px-3 py-2 rounded-md transition-colors"
            >
              Resume
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
