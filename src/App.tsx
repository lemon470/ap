import { useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PaymentsPage } from './pages/PaymentsPage';
import { FaqsPage } from './pages/FaqsPage';
import { PageRoute, PlanId } from './types';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Absolutpoint — Financial Market Research & Stock Advisory',
  about: 'About — Absolutpoint',
  services: 'Services — Absolutpoint',
  payments: 'Payments — Absolutpoint',
  faqs: 'Queries & FAQs — Absolutpoint',
};

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (
    hash === 'home' ||
    hash === 'about' ||
    hash === 'services' ||
    hash === 'payments' ||
    hash === 'faqs'
  ) {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseRouteFromHash());
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>('index-fo');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToProposalForm = () => {
    const formSection = document.getElementById('proposal-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 300);
    }
  };

  const handleSelectPlanForPayment = (planId: PlanId) => {
    setSelectedPlanId(planId);
    navigateTo('payments');
  };

  const handleSelectPlanForProposal = (planId: PlanId) => {
    setSelectedPlanId(planId);
    scrollToProposalForm();
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onRequestCallback={scrollToProposalForm}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onRequestCallback={scrollToProposalForm}
            nameInputRef={nameInputRef}
          />
        )}
        {currentPage === 'about' && <AboutPage nameInputRef={nameInputRef} />}
        {currentPage === 'services' && (
          <ServicesPage
            selectedPlanId={selectedPlanId}
            onSelectPlanForPayment={handleSelectPlanForPayment}
            onSelectPlanForProposal={handleSelectPlanForProposal}
            onSelectPlan={setSelectedPlanId}
            nameInputRef={nameInputRef}
          />
        )}
        {currentPage === 'payments' && (
          <PaymentsPage
            selectedPlanId={selectedPlanId}
            onSelectPlan={setSelectedPlanId}
            nameInputRef={nameInputRef}
          />
        )}
        {currentPage === 'faqs' && <FaqsPage nameInputRef={nameInputRef} />}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
