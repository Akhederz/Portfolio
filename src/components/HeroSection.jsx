import { motion } from 'framer-motion';

export function HeroSection() {
  return (
    <section className="hero-section">
      <motion.div className="hero-image-wrap" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }}>
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1000&q=80"
          alt="Portrait of the designer"
        />
      </motion.div>
      <motion.div className="hero-content" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }}>
        <p className="eyebrow">UX / Product Designer</p>
        <h1>Jordan Vale</h1>
        <p>
          I design elegant digital products that feel effortless for users and measurable for businesses.
        </p>
        <a className="cta" href="#projects">View My Work</a>
      </motion.div>
    </section>
  );
}
