import { motion } from 'framer-motion';
import { trainers } from '../data.js';

function Trainers() {
  return (
    <section className="section dark-section" id="trainers">
      <div className="section-header light">
        <p className="section-label">Meet The Team</p>
        <h2>Expert coaches ready to guide every session.</h2>
      </div>
      <div className="trainer-grid">
        {trainers.map((trainer, index) => (
          <motion.article
            key={trainer.name}
            className="trainer-card"
            whileHover={{ y: -10 }}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <img src={trainer.avatar} alt={`${trainer.name} portrait`} loading="lazy" />
            <div className="trainer-copy">
              <h3>{trainer.name}</h3>
              <p>{trainer.specialty}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Trainers;
