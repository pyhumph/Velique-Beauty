import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import CartDrawer from './CartDrawer';

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  return (
    <div className="page-shell">
      <Header />
      <div className="site-main">
        <Outlet />
      </div>
      <Footer />
      <CartDrawer />
    </div>
  );
}
