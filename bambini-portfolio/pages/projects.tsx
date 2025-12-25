import React from 'react';
import Layout from '../components/Layout';
import ProjectCard from '../components/ProjectCard';

/**
 * Projects page listing detailed case studies.
 */
export default function Projects() {
  const projects = [
    {
      title: 'AI‑Driven Scientific Reasoning Platform',
      problem:
        'Conventional LLM applications focus on summarization, not the structured reasoning needed for high‑risk scientific domains.',
      approach:
        'Designed a decision‑support system that models scientific reasoning via phase‑gated pipelines (problem definition, evidence mapping, gap analysis, hypothesis generation, decision gating, and R&D roadmapping) to produce transparent, falsifiable insights【526922045311500†L44-L52】.',
      stack:
        'React Native, Expo, TypeScript, custom reasoning pipeline, persistent session logic',
      challenges:
        'Balancing AI autonomy with transparency; designing UX for deep analytical workflows; exposing uncertainty and failure modes in high‑risk domains【526922045311500†L52-L57】.',
      learnings:
        'Structured reasoning dramatically improves reliability; transparent AI builds user trust; deep work requires intentional UX design.'
    },
    {
      title: 'Enterprise AI Knowledge Assistant',
      problem:
        'Enterprises need secure knowledge management systems that allow employees to search across proprietary documents while maintaining compliance and auditability.',
      approach:
        'Built an enterprise‑grade platform with secure document upload (PDF, DOCX, TXT), retrieval‑augmented generation, semantic search via PostgreSQL + pgvector, and role‑based access control【526922045311500†L63-L71】.',
      stack:
        'Next.js, Node.js, PostgreSQL with pgvector, Tailwind CSS, authentication & authorization',
      challenges:
        'Ensuring data privacy, role separation, and audit logging; optimizing vector search performance; designing intuitive admin dashboards【526922045311500†L66-L74】.',
      learnings:
        'Combining traditional databases with vector embeddings enables scalable RAG; thorough audit logging is essential for enterprise adoption.',
      link: 'https://enterprise-ai-navigator--bambiniedoardo.replit.app/login'
    },
    {
      title: 'NicheScribe AI — Content Marketing SaaS',
      problem:
        'Freelancers and small businesses struggle to produce targeted, multilingual content that aligns with their audience and SEO goals.',
      approach:
        'Developed a full‑featured SaaS that offers multi‑project management, audience targeting, tone & style control, multilingual generation, SEO optimization, and monetization tiers【526922045311500†L76-L85】.',
      stack:
        'React, Node.js/Express, PostgreSQL, Stripe for billing, OpenAI APIs, internationalization',
      challenges:
        'Integrating AI generation with user‑controlled tone/style; implementing free & premium tiers; ensuring SEO best practices in AI‑generated output.',
      learnings:
        'SaaS products require careful balancing of user flexibility and guardrails; monetization and user experience must be designed together.',
      link: 'https://file-share-sync-bambiniedoardo.replit.app/'
    },
    {
      title: 'Phase‑Gated Scientific Reasoning with LLMs (Research)',
      problem:
        'LLMs excel at language generation but lack structure for scientific decision‑making and hypothesis testing.',
      approach:
        'Proposed a structured phase‑gated reasoning framework with explicit stages such as evidence mapping, gap analysis, falsifiable hypothesis generation, and decision gating【526922045311500†L86-L99】.',
      stack:
        'Large Language Models (OpenAI), custom reasoning schema',
      challenges:
        'Encouraging LLMs to declare uncertainty; ensuring hypotheses are falsifiable; separating evidence strength.',
      learnings:
        'Structured prompting can transform generalist LLMs into decision‑support tools; transparency and failure awareness improve scientific integrity.',
      link: 'https://drive.google.com/file/d/1tjazI6Hu4IiFnFnP5j7B403d701spvct/view'
    },
    {
      title: 'Independent Research: Myostatin Inhibition via siRNA',
      problem:
        'Exploring therapeutic gene silencing strategies requires careful sequence design, delivery systems, and risk assessment.',
      approach:
        'Conducted theoretical research on siRNA‑based inhibition of the MSTN gene, covering sequence optimization, nanoparticle delivery, and preclinical development【526922045311500†L102-L110】.',
      stack:
        'Bioinformatics literature review, pharmacological modeling',
      challenges:
        'Assessing off‑target effects; balancing efficacy and safety; understanding regulatory pathways.',
      learnings:
        'Gene silencing via siRNA holds promise but requires meticulous risk analysis and economic evaluation.',
      link: 'https://drive.google.com/file/d/1DajH3wKxf2ndxffxkhpKvEjPuvTxB4pE/view'
    }
  ];

  return (
    <Layout>
      <h1>Projects</h1>
      <p>
        A selection of my most substantial projects and research. Each entry details
        the problem addressed, the technical approach, and the lessons learned.
      </p>
      {projects.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
    </Layout>
  );
}