import Footer from '../components/footer/footer'
import '../components/footer/footer.css'
import './ContactUs.css'

const ContactUs = () => {
  return (
    <>
      <div className="contact-page">
        <div className="contact-container">
          <div className="contact-hero">
            <h1>We’re here to help</h1>
            <p>
              Questions about orders, partnerships, or feedback? Reach out and our team will get back to you promptly.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <h3>Customer Care</h3>
              <p><strong>Phone:</strong> +94 11 234 5678</p>
              <p><strong>Email:</strong> support@tomato.com</p>
              <p>Daily 9:00 AM – 11:00 PM</p>
            </div>
            <div className="contact-card">
              <h3>Partner with Us</h3>
              <p><strong>Email:</strong> partners@tomato.com</p>
              <p>For restaurants and delivery partners</p>
            </div>
            <div className="contact-card">
              <h3>Press & Media</h3>
              <p><strong>Email:</strong> press@tomato.com</p>
              <p>Media kits and interview requests</p>
            </div>
          </div>

          <div className="contact-form-card">
            <h2>Send us a message</h2>
            <form className="contact-form">
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email" required />
              <input type="tel" placeholder="Phone (optional)" />
              <input type="text" placeholder="Subject" className="full" required />
              <textarea placeholder="How can we help?" className="full" required />
              <button type="submit" className="contact-submit">Submit</button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default ContactUs