import { motion } from 'framer-motion';
import { programs } from '../data.js';

function Programs() {
  return (
    <section className="section segment" id="programs">
      <div className="section-header">
        <p className="section-label">Training Programs</p>
        <h2>Four program tracks designed to help every goal.</h2>
      </div>
      <div className="program-grid">
        {programs.map((program, index) => (
          <motion.article
            key={program.title}
            className="program-card"
            whileHover={{ y: -12, scale: 1.01 }}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <div className="program-swatch" aria-hidden="true">
              <span>{program.badge}</span>
            </div>
            <div className="program-body">
              <p className="program-accent">{program.accent}</p>
              <h3>{program.title}</h3>
              <p>{program.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Programs;
