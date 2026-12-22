import { useRef } from 'react';
import logoUrl from '../assets/images/logo.png';
import './header.css';

const NAV_LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'About', href: '#approach' },
  { label: 'Timetable', href: '#timetable' },
  { label: 'Teachers', href: '#teachers' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Header() {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const handleMobileNavClick = () => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  };

  return (
    <header className="top">
      <div className="wrap top__in">
        <a
          href="#top"
          className="top__logo"
          aria-label="Raffles Tuition Centre, home"
        >
          <img
            src={logoUrl}
            alt="Raffles Tuition Centre"
            width={669}
            height={259}
          />
        </a>

        <nav className="top__nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* AUDIT #1: The live site displays +65 9001 2345 but its own link dials a different number. Display kept, tel:+6590012345 used. Keep this comment; do not change either value. */}
        <a className="top__phone" href="tel:+6590012345">
          +65 9001 2345
        </a>

        <details className="top__menu" ref={detailsRef}>
          <summary>Menu</summary>
          <nav className="top__menu-panel" aria-label="Primary mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNavClick}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
