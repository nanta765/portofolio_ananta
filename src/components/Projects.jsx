import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { projects } from '../data/portfolio';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: [0.4, 0, 0.2, 1] },
  }),
};

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className="project-card"
      variants={fadeInUp}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={index}
    >
      <div
        className="project-card-header"
        style={{ '--header-gradient': project.gradient }}
      >
        <div
          className="project-card-header"
          style={{
            position: 'absolute',
            inset: 0,
            background: project.gradient,
            opacity: 0.06,
            borderRadius: 0,
            padding: 0,
          }}
        />
        <div className="project-icon" style={{ background: project.gradient }}>
          {project.icon}
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
      </div>

      <div className="project-card-body">
        <p className="project-description">{project.description}</p>

        <ul className="project-features">
          {project.features.map(feature => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <div className="project-tags">
          {project.tags.map(tag => (
            <span key={tag} className="project-tag">{tag}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section" id="projects" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <span className="section-label">// Projects</span>
          <h2 className="section-title">Featured Work</h2>
          <p className="section-subtitle">
            A selection of projects that showcase my skills in backend development and AI.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
