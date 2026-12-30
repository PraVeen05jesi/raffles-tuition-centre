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

        {/* AUDIT #1: Resolved — client confirmed phone number updated from +65 9001 2345 to +65 9170 0870. */}
        <a className="top__phone" href="tel:+6591700870">
          +65 9170 0870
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
