import "../pages.css";

function Contact() {
  return (
    <div className="page">
      <div className="page-hero">
        <h1>Contact Us</h1>
        <p className="subtitle">We'd love to hear from you.</p>
      </div>

      <div className="contact-card">
        <div className="contact-row">
          <span className="contact-icon">📧</span>
          <div>
            <h4>Email</h4>
            <p>support@shopportal.com</p>
          </div>
        </div>

        <div className="contact-row">
          <span className="contact-icon">📞</span>
          <div>
            <h4>Phone</h4>
            <p>+91 9876543210</p>
          </div>
        </div>

        <div className="contact-row">
          <span className="contact-icon">📍</span>
          <div>
            <h4>Address</h4>
            <p>Bangalore, Karnataka</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
