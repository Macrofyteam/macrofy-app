import React from 'react';
import Layout from '../components/Layout';

/**
 * About page providing background and philosophy.
 */
export default function About() {
  return (
    <Layout>
      <h1>About</h1>
      <p>
        I’m an AI‑focused full‑stack engineer and product builder based in
        Rome. My work spans the design, development, and deployment of
        intelligent applications that solve real problems. I thrive in
        ambiguous, early‑stage environments where autonomy, critical
        thinking, and a founder mindset are essential.
      </p>
      <p>
        My background covers AI‑driven systems, retrieval‑augmented generation
        (RAG) pipelines, prompt engineering, and full‑stack web & mobile
        development. I’ve built deployed platforms—ranging from mobile apps
        and SaaS products to scientific decision‑support systems—by marrying
        rigorous reasoning with product vision.
      </p>
      <h2>Experience</h2>
      <p>
        <strong>Founder & CEO – Macrofy (Apr 2025 – Present)</strong>: Conceived and built an AI‑powered
        mobile application from scratch. I owned architecture, backend logic,
        authentication, analytics, and user experience while leading product
        vision and feature prioritization【526922045311500†L31-L41】.
      </p>
      <h2>Research & Projects</h2>
      <p>
        My current focus is on building an AI‑driven scientific reasoning
        platform that transforms large language models from answer generators
        into transparent decision‑support tools【526922045311500†L44-L55】. I’ve also delivered an
        enterprise knowledge assistant with secure document upload,
        retrieval‑augmented generation, semantic search, and role‑based
        access control【526922045311500†L63-L71】. In addition, I built NicheScribe AI, an AI
        content‑marketing SaaS that provides multilingual generation, SEO
        optimization, and audience targeting【526922045311500†L76-L85】.
      </p>
      <h2>Skills</h2>
      <ul>
        <li>
          <strong>AI & Data:</strong> LLMs, retrieval‑augmented generation, vector embeddings,
          prompt engineering
        </li>
        <li>
          <strong>Full‑Stack Development:</strong> JavaScript, TypeScript, Python, React,
          React Native, Expo
        </li>
        <li>
          <strong>Backend & Databases:</strong> Node.js, Express, PostgreSQL, Firebase/
          Firestore, authentication & authorization
        </li>
        <li>
          <strong>Product & System Design:</strong> end‑to‑end architecture, data modeling,
          user experience, performance, scalability
        </li>
        <li>
          <strong>Tools & Workflow:</strong> Git, Vite, Replit, modern build tools
        </li>
      </ul>
      <h2>Philosophy</h2>
      <p>
        Technology should be grounded in evidence and designed for real impact.
        I avoid buzzwords and focus on provable, defensible engineering. In my
        work, I emphasize transparent AI systems that expose uncertainty,
        risks, and failure modes. Whether building a startup or collaborating
        with a team, my goal is to deliver elegant solutions that stand up to
        scrutiny and scale gracefully.
      </p>
    </Layout>
  );
}