import React from 'react';
import Layout from '../components/Layout';

/**
 * CV page offering a downloadable PDF and an embedded preview.
 */
export default function CV() {
  return (
    <Layout>
      <h1>Curriculum Vitae</h1>
      <p>
        Download my résumé as a PDF or view it directly in your browser. The
        document outlines my experience, projects, skills, education, and
        training in a concise, ATS‑friendly format.
      </p>
      <p>
        <a href="/resume.pdf" download className="button">
          Download PDF
        </a>
      </p>
      <object data="/resume.pdf" type="application/pdf" width="100%" height="800px">
        <p>
          If the PDF does not load, you can download it directly
          <a href="/resume.pdf">here</a>.
        </p>
      </object>
    </Layout>
  );
}