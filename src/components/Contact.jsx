import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiMail, FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';
import { socialLinks } from '../data/portfolio';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const socials = [
    { icon: <FiGithub />, href: socialLinks.github, label: 'GitHub' },
    { icon: <FiLinkedin />, href: socialLinks.linkedin, label: 'LinkedIn' },
    { icon: <FiInstagram />, href: socialLinks.instagram, label: 'Instagram' },
  ];

  return (
    <>
      <section className="contact section" id="contact" ref={ref}>
        <div className="container">
          <motion.div
            className="contact-content"
            variants={fadeInUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <span className="section-label">// Contact</span>
            <h2 className="contact-title">
              Let&apos;s Work <span className="gradient-text">Together</span>
            </h2>
            <p className="contact-subtitle">
              Have a project in mind or want to collaborate? I&apos;d love to hear from you.
              Feel free to reach out and let&apos;s build something great.
            </p>

            <motion.a
              href={`mailto:${socialLinks.email}`}
              className="contact-email-btn"
              variants={fadeInUp}
              custom={1}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <FiMail />
              Say Hello
            </motion.a>

            <motion.div
              className="social-links"
              variants={fadeInUp}
              custom={2}
            >
              {socials.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  id={`social-${social.label.toLowerCase()}`}
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p className="footer-text">
            © {new Date().getFullYear()} Ananta Tusan. Built with{' '}
            <span className="heart">♥</span> and React.
          </p>
        </div>
      </footer>
    </>
  );
}
