import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";

const navItems = [
  { name: "Home", path: "#hero" },
  { name: "About", path: "#about" },
  { name: "Portfolio", path: "#portfolio" },
  { name: "Roadmap", path: "#roadmap" },
  { name: "Contact", path: "#contact" },
];

type HeaderProps = {
  isMainPage: boolean;
};

const Header: React.FC<HeaderProps> = ({ isMainPage }) => {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isMainPage) return;

    const supportsGrouping =
      typeof CSS !== "undefined" && CSS.supports("scroll-target-group: auto");
    let frame = 0;

    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (supportsGrouping) {
          const current = document.querySelector<HTMLAnchorElement>(
            ".scrollspy-nav a:target-current"
          );
          setActiveSection(current?.hash.slice(1) ?? "hero");
          return;
        }
        const scrollPos = window.scrollY + window.innerHeight / 2;
        let current = "hero";
        for (const { path } of navItems) {
          const section = document.getElementById(path.slice(1));
          if (section && section.offsetTop <= scrollPos) current = section.id;
        }
        setActiveSection(current);
      });
    };

    sync();
    document.addEventListener("scroll", sync, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", sync);
    };
  }, [isMainPage]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [mobileMenuOpen]);

  const renderLink = (item: (typeof navItems)[number], mobile: boolean) => {
    const isActive = activeSection === item.path.slice(1);
    const classes = `${
      mobile ? "block w-full" : ""
    } transition-colors duration-200 hover:text-green-400 ${
      isActive ? "font-semibold text-green-400" : "text-white"
    }`;

    const props = {
      className: classes,
      "aria-current": (isActive ? "true" : undefined) as "true" | undefined,
      onClick: () => setMobileMenuOpen(false),
    };

    return isMainPage ? (
      <a key={item.path} href={item.path} {...props}>
        {item.name}
      </a>
    ) : (
      <Link key={item.path} to={{ pathname: "/", hash: item.path }} {...props}>
        {item.name}
      </Link>
    );
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 z-40 h-auto w-full bg-black/80 text-white backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between p-5">
        <p className="text-xl font-bold">Personal</p>

        <nav className="scrollspy-nav hidden sm:block" aria-label="Main navigation">
          <ul className="flex gap-8 text-center">
            {navItems.map((item) => (
              <li key={item.path}>{renderLink(item, false)}</li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 focus:outline-hidden sm:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          aria-controls={menuId}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <svg
            className="h-6 w-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id={menuId}
          className="scrollspy-nav bg-black/90 backdrop-blur-md sm:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-4 p-6 text-center">
            {navItems.map((item) => (
              <li key={item.path}>{renderLink(item, true)}</li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
