
import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject ||
      !formData.message.trim()
    ) {
      setStatus('Please fill in all fields.')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(formData.email)) {
      setStatus('Please enter a valid email address.')
      return
    }

    setStatus('Message submitted successfully! Thank you for contacting CosmoVerse. 🚀')

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  return (
    <div className="contact-page">

      <section className="contact-hero">
        <span>CONTACT COSMOVERSE</span>
        <h1>Let's Connect Across the Universe!</h1>
        <p>
          Have a question, suggestion or idea?
          We would love to hear from you.
        </p>
      </section>

      <section className="contact-container">

        <div className="contact-info">

          <h2>Get in Touch</h2>

          <p>
            Your curiosity drives discovery.
            Connect with us and become part of
            the CosmoVerse community.
          </p>

          <div className="contact-info-card">
            <span>📧</span>
            <div>
              <h3>Email Support</h3>
              <p>Reach out to us for queries and support.</p>
            </div>
          </div>

          <div className="contact-info-card">
            <span>💡</span>
            <div>
              <h3>Share Your Ideas</h3>
              <p>Have an idea to improve CosmoVerse? Tell us!</p>
            </div>
          </div>

          <div className="contact-info-card">
            <span>🌌</span>
            <div>
              <h3>Explore Together</h3>
              <p>Let's discover the universe together.</p>
            </div>
          </div>

        </div>

        <div className="contact-form-box">

          <h2>Send Us a Message</h2>
          <p>Fill in the details below.</p>

          <form onSubmit={handleSubmit}>

            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />

            <label>Subject</label>
            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
            >
              <option value="">Select a subject</option>
              <option value="General Query">General Query</option>
              <option value="Technical Issue">Technical Issue</option>
              <option value="Feedback">Feedback</option>
              <option value="Space Mission Query">Space Mission Query</option>
              <option value="Other">Other</option>
            </select>

            <label>Your Message</label>
            <textarea
              name="message"
              placeholder="Write your message here..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
            />

            <button type="submit">
              Send Message 🚀
            </button>

            {status && (
              <p className="contact-status" role="status">
                {status}
              </p>
            )}

          </form>
        </div>

      </section>

      <section className="contact-footer">
        <h2>One Platform. Infinite Discoveries.</h2>
        <p>Discover More. Learn More. Explore Beyond.</p>
      </section>

    </div>
  )
}

export default Contact
