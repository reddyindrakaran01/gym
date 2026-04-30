import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data.js';

function Navbar({ activeSection, setActiveSection }) {
  const [open, setOpen] = useState(false);

  const handleLinkClick = (href, label) => {
    setActiveSection(label.toLowerCase());
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="navbar" id="home">
      <div className="navbar-inner">
        <a href="#home" className="brand" onClick={() => handleLinkClick('#home', 'Home')}>
          IronCore
        </a>
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <button
              key={link.href}
              className={activeSection === link.label.toLowerCase() ? 'nav-link active' : 'nav-link'}
              onClick={() => handleLinkClick(link.href, link.label)}
            >
              {link.label}
            </button>
          ))}
        </nav>
        <button className="hamburger" onClick={() => setOpen((value) => !value)} aria-label="Open navigation menu">
          <span className={open ? 'line line-1 open' : 'line line-1'}></span>
          <span className={open ? 'line line-2 open' : 'line line-2'}></span>
          <span className={open ? 'line line-3 open' : 'line line-3'}></span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                className="mobile-link"
                onClick={() => handleLinkClick(link.href, link.label)}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
