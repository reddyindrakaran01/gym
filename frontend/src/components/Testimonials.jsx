import { motion } from 'framer-motion';
import { testimonials } from '../data.js';

function Testimonials() {
  return (
    <section className="section feedback-section">
      <div className="section-header">
        <p className="section-label">Member Success</p>
        <h2>Real results from driven gym members.</h2>
      </div>
      <div className="testimonial-slider">
        {testimonials.map((item, index) => (
          <motion.article
            key={item.name}
            className="testimonial-card"
            whileHover={{ scale: 1.01 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <p className="testimonial-quote">“{item.quote}”</p>
            <div className="testimonial-author">
              <span>{item.name}</span>
              <small>{item.role}</small>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
