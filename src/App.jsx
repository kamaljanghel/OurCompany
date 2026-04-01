import { useState } from 'react'
import './App.css'

function App() {
  const services = [
    { id: 1, title: 'Web Development', desc: 'Modern single-page apps, frameworks, and APIs', icon: '[Web]' },
    { id: 2, title: 'Cloud Solutions', desc: 'Serverless + containerized infrastructure', icon: '[Cloud]' },
    { id: 3, title: 'AI Integration', desc: 'Custom ML pipelines & smart automation', icon: '[AI]' },
  ]

  const [activeService, setActiveService] = useState(services[0])
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleFormChange = (key) => (event) => {
    setSubmitted(false)
    setFormData((prev) => ({ ...prev, [key]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      return
    }
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-content">
          <h1>KayalTech Studio</h1>
          <p>Beautiful products with modern UX, performant architecture, and automated delivery.</p>
          <a href="#services" className="cta">Explore Services</a>
        </div>
      </header>

      <nav className="site-nav">
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <main>
        <section id="services" className="section">
          <h2>Our Services</h2>
          <p className="section-subtitle">Pick your focus and let us build a scalable solution.</p>
          <div className="cards">
            {services.map((service) => (
              <article
                key={service.id}
                className={`card ${activeService?.id === service.id ? 'active' : ''}`}
                onMouseEnter={() => setActiveService(service)}
              >
                <div className="card-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                {activeService.id === service.id && <span className="badge">Selected</span>}
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section alt">
          <h2>About Us</h2>
          <p>We craft high-impact systems using modern React, TypeScript, and cloud architectures with a focus on user simplicity and developer happiness.</p>
          <ul className="features">
            <li>Rapid iteration</li>
            <li>Composable architecture</li>
            <li>Secure & compliant</li>
          </ul>
        </section>

        <section id="contact" className="section">
          <h2>Contact Us</h2>
          <form onSubmit={handleSubmit} className="contact-card">
            <input type="text" placeholder="Your Name" value={formData.name} onChange={handleFormChange('name')} required />
            <input type="email" placeholder="Your Email" value={formData.email} onChange={handleFormChange('email')} required />
            <textarea placeholder="Your Message" value={formData.message} onChange={handleFormChange('message')} required />
            <button type="submit">Send Message</button>
          </form>

          {submitted && <div className="toast">Thanks! Your message was sent successfully.</div>}
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 KayalTech Studio — Built with React + Vite</p>
      </footer>
    </div>
  )
}

export default App
