import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { skills } from '../data/portfolio';

function SkillBar({ name, level, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div className="skill-item" ref={ref}>
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-percent">{level}%</span>
      </div>
      <div className="skill-bar">
        <motion.div
          className="skill-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay * 0.1, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </div>
  );
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section" id="about" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <span className="section-label">// About</span>
          <h2 className="section-title">Get to Know Me</h2>
          <p className="section-subtitle">
            A passionate developer who loves turning ideas into reality through clean, scalable code.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            variants={fadeInUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            custom={1}
          >
            <p>
              I&apos;m <strong>I Gusti Bagus Ananta Tusan Semadi</strong>, a dedicated{' '}
              <strong>Back-End Developer</strong> with a deep passion for building
              reliable and efficient server-side applications. I thrive on solving
              complex problems and designing systems that scale.
            </p>
            <p>
              My journey in software development has been driven by curiosity and a
              constant desire to learn. From mastering <strong>Laravel</strong> and
              PHP for web backends to exploring <strong>AI and Computer Vision</strong>,
              I enjoy pushing the boundaries of what technology can achieve.
            </p>
            <p>
              I believe in writing <strong>clean, maintainable code</strong> and
              following best practices. Whether it&apos;s designing RESTful APIs,
              optimizing database queries, or architecting microservices, I bring
              a professional and detail-oriented approach to every project.
            </p>

            <div className="about-stats">
              {[
                { number: '2+', label: 'Projects Built' },
                { number: '5+', label: 'Technologies' },
                { number: '1st', label: 'Place Winner' },
                { number: '∞', label: 'Lines of Code' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="stat-card"
                  variants={fadeInUp}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                  custom={i + 2}
                >
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="skills-container"
            variants={fadeInUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            custom={2}
          >
            {skills.map((skill, i) => (
              <SkillBar key={skill.name} {...skill} delay={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
