import React from 'react';
import Link from 'next/link';
import Layout from '../components/Layout';

/**
 * Home page showcasing a concise value proposition.
 */
export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <h1>Building AI‑Driven Products with Precision & Vision</h1>
        <p>
          I’m Edoardo Bambini, an AI‑focused full‑stack engineer and founder. I design and
          build production‑ready AI applications and platforms that combine deep
          engineering execution with rigorous reasoning and product leadership.
        </p>
        <Link href="/projects" className="button">Explore Projects</Link>
      </section>
    </Layout>
  );
}