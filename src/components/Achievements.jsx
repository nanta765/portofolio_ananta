import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { achievements } from '../data/portfolio';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: [0.4, 0, 0.2, 1] },
  }),
};

function AchievementCard({ achievement, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className="achievement-card"
      variants={fadeInUp}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={index}
      style={{ '--card-gradient': achievement.gradient }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: achievement.gradient,
          borderRadius: 'var(--radius-full) var(--radius-full) 0 0',
        }}
      />

      <div className="achievement-top">
        <div
          className="achievement-icon"
          style={{
            background: achievement.gradient,
            color: '#fff',
          }}
        >
          {achievement.icon}
        </div>
        <span className="achievement-year">{achievement.year}</span>
      </div>

      <h3 className="achievement-title">{achievement.title}</h3>
      <p className="achievement-org">{achievement.organization}</p>
      <p className="achievement-desc">{achievement.description}</p>
    </motion.div>
  );
}

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section" id="achievements" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <span className="section-label">// Achievements</span>
          <h2 className="section-title">Recognition & Awards</h2>
          <p className="section-subtitle">
            Milestones that reflect my dedication, competitive spirit, and continuous growth.
          </p>
        </motion.div>

        <div className="achievements-grid">
          {achievements.map((achievement, i) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
