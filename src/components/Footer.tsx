import { DESK_CONTACT, NAV_ITEMS } from '../data/advisoryData';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-light-on-surface text-light-on-primary border-t-2 border-t-accent">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-10 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex flex-col gap-2">
            <span className="font-headline text-title-lg text-light-on-primary">
              Absolutpoint Research Pvt. Ltd.
            </span>
            <span className="font-mono text-label-sm text-light-on-primary-container">
              SEBI Research Analyst Reg. No.: {DESK_CONTACT.sebiReg}
            </span>
            <p className="font-body text-body-md text-light-on-primary-container max-w-md">
              {DESK_CONTACT.address}
            </p>
          </div>

          <div className="md:col-span-7 flex flex-wrap md:justify-end gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                className="font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-white/15">
          <p className="font-body text-label-sm text-light-on-primary-container leading-relaxed">
            Disclosure: Investments in securities market are subject to market risks. Read all the
            related documents carefully before investing. Registration granted by SEBI and
            certification from NISM in no way guarantee performance of the intermediary or provide
            any assurance of returns to investors.
          </p>
        </div>
      </div>
    </footer>
  );
}
