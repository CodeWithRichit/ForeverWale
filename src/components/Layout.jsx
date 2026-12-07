import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

// The frame shared by every page: header on top, page in the middle, footer at the bottom.
export default function Layout() {
  const { pathname } = useLocation();

  // Start every new page at the top
  useEffect(function () { window.scrollTo(0, 0); }, [pathname]);

  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
