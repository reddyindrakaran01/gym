import { useState } from 'react';
import { motion } from 'framer-motion';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, error: '', success: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Server error' }));
        throw new Error(errorData.error || 'Unable to send message.');
      }

      const data = await response.json();

      setFormData({ name: '', email: '', message: '' });
      setStatus({ loading: false, error: '', success: data.message });
    } catch (error) {
      setStatus({ loading: false, error: error.message, success: '' });
    }
  };

  return (
    <section className="contact-section" id="contact">
      <motion.div
        className="contact-panel"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <div className="contact-header">
          <p className="section-label light">Get in touch</p>
          <h2>Send a note and we’ll follow up with a custom plan.</h2>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label className="input-group">
            <span>Name</span>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              required
            />
          </label>

          <label className="input-group">
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="input-group">
            <span>Message</span>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your goals or questions"
              required
            />
          </label>

          <button className="contact-submit" type="submit" disabled={status.loading}>
            {status.loading ? 'Sending…' : 'Send Message'}
          </button>

          <div className="contact-status">
            {status.success && <p className="success">{status.success}</p>}
            {status.error && <p className="error">{status.error}</p>}
          </div>
        </form>
      </motion.div>
    </section>
  );
}

export default Contact;
