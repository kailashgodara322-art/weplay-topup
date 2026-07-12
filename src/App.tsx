import { useState } from 'react';
import { Package } from './data/packages';
import Navbar from './components/Navbar';
import PurchasePopup from './components/PurchasePopup';
import Toast from './components/Toast';
import SuccessOverlay from './components/SuccessOverlay';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import TopUpPage from './pages/TopUpPage';
import PaymentPage from './pages/PaymentPage';
import UnbanPage from './pages/UnbanPage';
import UnbanPaymentPage from './pages/UnbanPaymentPage';
import ContactPage from './pages/ContactPage';

type Page = 'home' | 'topup' | 'payment' | 'unban' | 'unban-payment' | 'contact';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [selectedPkg, setSelectedPkg] = useState<Package | null>(null);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2500);
  };

  const onBuyPackage = (pkg: Package) => {
    setSelectedPkg(pkg);
    navigate('payment');
  };

  const onSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setSuccessVisible(true);
  };

  const closeSuccess = () => {
    setSuccessVisible(false);
    navigate('home');
  };

  const navPage = page === 'payment' ? 'topup' : page === 'unban-payment' ? 'unban' : page as 'home' | 'topup' | 'unban' | 'contact';

  return (
    <div className="bg-game min-h-screen">
      <Navbar currentPage={navPage} onNavigate={p => navigate(p as Page)} />
      <PurchasePopup />
      <Toast message={toastMsg} visible={toastVisible} />
      <SuccessOverlay visible={successVisible} message={successMsg} onClose={closeSuccess} />
      <FloatingWhatsApp />

      <main>
        {page === 'home' && (
          <HomePage onNavigate={p => navigate(p as Page)} onBuyPackage={onBuyPackage} />
        )}
        {page === 'topup' && (
          <TopUpPage onBuyPackage={onBuyPackage} />
        )}
        {page === 'payment' && (
          <PaymentPage
            pkg={selectedPkg}
            onBack={() => navigate('topup')}
            onSuccess={onSuccess}
            showToast={showToast}
          />
        )}
        {page === 'unban' && (
          <UnbanPage onNavigate={p => navigate(p as Page)} />
        )}
        {page === 'unban-payment' && (
          <UnbanPaymentPage
            onBack={() => navigate('unban')}
            onSuccess={onSuccess}
            showToast={showToast}
          />
        )}
        {page === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={p => navigate(p as Page)} />
    </div>
  );
}
