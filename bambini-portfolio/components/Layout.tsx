import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

/**
 * Layout component that wraps pages with a consistent header, container, and footer.
 */
export default function Layout({ children }: LayoutProps) {
  return (
    <>
      <header>
        <div className="container">
          <Navbar />
        </div>
      </header>
      <main className="container">{children}</main>
      <footer>
        <div className="container">
          <Footer />
        </div>
      </footer>
    </>
  );
}