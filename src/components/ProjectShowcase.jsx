import { motion, useScroll, useTransform } from 'framer-motion';
import { ProjectCard } from './ProjectCard';

export function ProjectShowcase({ projects, simpleView }) {
  const { scrollYProgress } = useScroll();

  return (
    <section id="projects" className={`projects-section ${simpleView ? 'simple' : ''}`}>
      <h2>My Projects</h2>
      {simpleView ? (
        <div className="simple-list">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      ) : (
        <div className="cinematic-stack">
          {projects.map((project, index) => {
            const start = 0.2 + index * 0.12;
            const mid = start + 0.07;
            const end = start + 0.14;
            const y = useTransform(scrollYProgress, [start, mid, end], [240, 0, -220]);
            const rotate = useTransform(scrollYProgress, [start, mid, end], [18, 0, -16]);
            const opacity = useTransform(scrollYProgress, [start, mid, end], [0, 1, 0]);
            const x = useTransform(scrollYProgress, [start, mid, end], [0, (index % 2 === 0 ? 42 : -42), 0]);

            return (
              <motion.div
                key={project.title}
                className="card-orbit"
                style={{ y, rotate, opacity, x, zIndex: projects.length - index }}
              >
                <ProjectCard project={project} />
              </motion.div>
            );
          })}
          <div className="spiral-spine" aria-hidden="true" />
        </div>
      )}
    </section>
  );
}
