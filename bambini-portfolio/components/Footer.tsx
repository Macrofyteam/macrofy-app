import React from 'react';

/**
 * Simple site footer with copyright.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <div>
      © {currentYear} Edoardo Bambini. All rights reserved.
    </div>
  );
}