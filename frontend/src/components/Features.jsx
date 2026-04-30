import { motion } from 'framer-motion';
import { featureCards } from '../data.js';

function Features() {
  return (
    <section className="section segment" id="features">
      <div className="section-header">
        <p className="section-label">Why IronCore</p>
        <h2>Built for athletes and everyday champions alike.</h2>
      </div>
      <div className="feature-grid">
        {featureCards.map((feature, index) => (
          <motion.article
            key={feature.title}
            className="feature-card"
            whileHover={{ y: -10 }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
          >
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Features;
