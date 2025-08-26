import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LiveChat from './LiveChat';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [showChat, setShowChat] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Submit form to backend
    console.log('Contact form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
  };

  const faqs = [
    {
      question: 'How do I adopt a pet?',
      answer: 'Browse our available pets, find one you like, and fill out an adoption application. We will review your application and contact you within 48 hours.'
    },
    {
      question: 'What is the adoption fee?',
      answer: 'Adoption fees vary by pet and typically range from $50-$300. This includes vaccinations, spaying/neutering, and microchipping.'
    },
    {
      question: 'Can I return a pet if it doesn\'t work out?',
      answer: 'Yes, we have a 30-day return policy. We want to ensure both you and the pet are happy with the adoption.'
    },
    {
      question: 'Do you ship pets?',
      answer: 'No, we do not ship pets. You must be able to pick up your adopted pet in person from our shelter.'
    },
    {
      question: 'What if I have other pets at home?',
      answer: 'We can help you find a pet that will get along with your existing pets. We also offer meet-and-greet sessions to ensure compatibility.'
    }
  ];

  return (
    <div>
      <div className="contact-container">
        <h1 className="contact-title">Contact Us</h1>

        <div className="contact-grid">
          {/* Contact Form */}
          <div className="contact-card">
            <h3 className="card-title">Send us a Message</h3>

            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="form-input"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="form-textarea"
              />

              <button type="submit" className="btn btn-full-width">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="contact-card">
            <h3 className="card-title">Get in Touch</h3>

            <div className="contact-info-section">
              <h4>📍 Address</h4>
              <p>123 Rescue Lane<br />New York, NY 10001</p>
            </div>

            <div className="contact-info-section">
              <h4>📞 Phone</h4>
              <p>+1 (555) 123-4567</p>
            </div>

            <div className="contact-info-section">
              <h4>✉️ Email</h4>
              <p>info@petadopt.org</p>
            </div>

            <div className="contact-info-section">
              <h4>🕒 Hours</h4>
              <p>Monday-Friday: 9AM-6PM<br />Saturday: 10AM-4PM<br />Sunday: Closed</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h3 className="card-title">Frequently Asked Questions</h3>

          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <h4 className="faq-question">{faq.question}</h4>
                <p className="faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Support */}
        <div className="chat-support">
          <h3>Need Immediate Help?</h3>
          <p>
            Our support team is available to chat with you in real-time.
          </p>
          <button
            className="btn btn-success"
            onClick={() => setShowChat(true)}
          >
            💬 Start Live Chat
          </button>
          {showChat && <LiveChat onClose={() => setShowChat(false)} />}
        </div>
      </div>
    </div>
  );
};

export default Contact;
