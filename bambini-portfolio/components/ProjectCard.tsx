import React from 'react';

export interface ProjectCardProps {
  title: string;
  problem: string;
  approach: string;
  stack: string;
  challenges?: string;
  learnings?: string;
  link?: string;
}

/**
 * Presentation card for portfolio projects. Highlights problem, approach, stack,
 * and optional challenges and lessons learned. If a link is provided, it
 * surfaces a call to action.
 */
export default function ProjectCard({
  title,
  problem,
  approach,
  stack,
  challenges,
  learnings,
  link
}: ProjectCardProps) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p><strong>Problem:</strong> {problem}</p>
      <p><strong>Approach:</strong> {approach}</p>
      <p><strong>Tech Stack:</strong> {stack}</p>
      {challenges && <p><strong>Challenges:</strong> {challenges}</p>}
      {learnings && <p><strong>Lessons:</strong> {learnings}</p>}
      {link && (
        <p>
          <a href={link} target="_blank" rel="noopener" className="button">
            View Project
          </a>
        </p>
      )}
    </div>
  );
}