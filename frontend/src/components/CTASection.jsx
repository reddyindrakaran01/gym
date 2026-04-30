import { motion } from 'framer-motion';

function CTASection() {
  return (
    <section className="cta-section">
      <motion.div
        className="cta-panel"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <p className="section-label light">Take the first step</p>
          <h2>Start your journey today and become stronger than your strongest excuse.</h2>
        </div>
        <a className="primary-button" href="#contact">
          Start Your Journey Today
        </a>
      </motion.div>
    </section>
  );
}

export default CTASection;
