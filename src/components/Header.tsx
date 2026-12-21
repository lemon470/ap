import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/advisoryData';
import { PageRoute } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onRequestCallback: () => void;
}

export function Header({ currentPage, onNavigate, onRequestCallback }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <rect x="2" y="20" width="8" height="6" fill="#4ADE80" />
            <rect x="10" y="13" width="8" height="13" fill="#15734E" />
            <rect x="18" y="6" width="8" height="20" fill="#0D1411" />
          </svg>
          <span className="font-headline text-title-lg text-light-on-surface leading-none whitespace-nowrap shrink-0">
            Absolutpoint
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.route);
                }}
                className={`font-body text-label-lg whitespace-nowrap shrink-0 border-b-2 pb-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary ${
                  isActive
                    ? 'text-light-on-surface border-accent'
                    : 'text-light-on-surface-variant hover:text-light-on-surface border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onRequestCallback();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Request Callback
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-6 py-4 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.route);
                }}
                className={`py-2.5 px-3 rounded font-body text-label-lg transition-colors ${
                  isActive
                    ? 'bg-light-surface-container text-light-on-surface'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onRequestCallback();
            }}
            className="mt-2 w-full inline-flex items-center justify-center px-4 py-3 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            Request Callback
          </button>
        </div>
      )}
    </header>
  );
}
