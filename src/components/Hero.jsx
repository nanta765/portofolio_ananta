import { motion } from 'framer-motion';
import { FiArrowDown, FiMail } from 'react-icons/fi';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg-gradient" />
      <div className="hero-bg-gradient-2" />

      <div className="container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <span className="pulse" />
            Available for opportunities
          </motion.div>

          <h1 className="hero-name">
            Hi, I&apos;m{' '}
            <span className="gradient-text">Ananta Tusan</span>
          </h1>

          <motion.p
            className="hero-role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {'> '}Back-End Developer
          </motion.p>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Passionate about building robust, scalable backend systems.
            Focused on clean architecture, efficient APIs, and solving
            complex problems through code.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <a href="#contact" className="btn-primary" onClick={e => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <FiMail />
              Get in Touch
            </a>
            <a href="#projects" className="btn-secondary" onClick={e => {
              e.preventDefault();
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <FiArrowDown />
              View Projects
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
        >
          <div className="hero-image-container">
            <div className="hero-image-ring" />
            <img
              className="hero-image"
              src="ananta.png"
              alt="Ananta Tusan — Back-End Developer"
              loading="eager"
            />

            <motion.div
              className="hero-float-card card-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 }}
            >
              🚀 Laravel Expert
            </motion.div>

            <motion.div
              className="hero-float-card card-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.3 }}
            >
              🧠 AI Enthusiast
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
