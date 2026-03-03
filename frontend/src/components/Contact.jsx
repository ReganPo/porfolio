import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="centered-section contact-section">
      <h2>Contact Me</h2>

      <div className="centered-content">
        <p>You can reach me directly via email, WhatsApp, or phone.</p>

        <p className="contact-item">
          <span role="img" aria-label="email">
            📧
          </span>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=regan2065@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            regan2065@gmail.com
          </a>
        </p>

        <p className="contact-item">
          <span role="img" aria-label="whatsapp">
            💬
          </span>
          <a
            href="https://wa.me/256761145579?text=Hi%20Regan"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
        </p>

        <p className="contact-item">
          <span role="img" aria-label="phone">
            📱
          </span>
          <a href="tel:+256761145579">+256 761 145 579</a>
        </p>
      </div>
    </section>
  );
}

export default Contact;
