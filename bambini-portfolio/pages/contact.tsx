import React from 'react';
import Layout from '../components/Layout';

/**
 * Contact page with professional contact details.
 */
export default function Contact() {
  return (
    <Layout>
      <h1>Contact</h1>
      <p>
        I’m open to discussing collaborations, opportunities, and new ideas.
        Whether you’re a founder, recruiter, or investor, feel free to reach
        out.
      </p>
      <p>
        <strong>Email:</strong>{' '}
        <a href="mailto:bambiniedoardo@gmail.com">bambiniedoardo@gmail.com</a>
      </p>
      <p>
        <strong>Location:</strong> Rome, Italy
      </p>
    </Layout>
  );
}