import { motion } from 'framer-motion';
import { pricingPlans } from '../data.js';

function Pricing() {
  return (
    <section className="section segment" id="pricing">
      <div className="section-header">
        <p className="section-label">Membership Plans</p>
        <h2>Choose a plan built for long-term momentum.</h2>
      </div>
      <div className="pricing-grid">
        {pricingPlans.map((plan, index) => (
          <motion.article
            key={plan.name}
            className={plan.popular ? 'pricing-card popular' : 'pricing-card'}
            whileHover={{ y: -14 }}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <div className="pricing-head">
              <span className="plan-name">{plan.name}</span>
              {plan.popular && <span className="plan-badge">Popular</span>}
            </div>
            <div className="price-block">
              <span className="price-value">{plan.price}</span>
              <span className="price-cycle">/mo</span>
            </div>
            <p className="plan-description">{plan.description}</p>
            <ul className="plan-features">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a className="price-button" href="#contact">
              Start Now
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Pricing;
