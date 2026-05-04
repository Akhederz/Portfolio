export function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="meta"><span>Role</span>{project.role}</div>
      <div className="meta"><span>Tools</span>{project.tools}</div>
      <button className="case-study">View Case Study</button>
    </article>
  );
}
