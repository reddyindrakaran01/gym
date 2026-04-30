import { motion } from 'framer-motion';

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-visual" aria-hidden="true"></div>
      <div className="hero-content">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="eyebrow">Premium Fitness Experience</span>
          <h1>Transform Your Body, Transform Your Life.</h1>
          <p>
            Train with elite coaches, recover in modern studios, and follow tailored plans built to deliver fast,
            sustainable results.
          </p>
          <div className="hero-actions">
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              className="primary-button"
              href="#pricing"
            >
              Join Now
            </motion.a>
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              className="secondary-button"
              href="#programs"
            >
              Explore Programs
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
