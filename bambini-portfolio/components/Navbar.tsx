import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';

/**
 * Primary site navigation. Highlights the active route.
 */
export default function Navbar() {
  const router = useRouter();
  const { pathname } = router;

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/cv', label: 'CV' },
    { href: '/contact', label: 'Contact' }
  ];

  return (
    <nav>
      {navItems.map(({ href, label }) => (
        <Link key={href} href={href} legacyBehavior>
          <a className={pathname === href ? 'active' : undefined}>{label}</a>
        </Link>
      ))}
    </nav>
  );
}