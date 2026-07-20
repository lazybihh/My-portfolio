import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <h2 className="section-title">Contact Me</h2>

      <div className="contact-card">

        <div className="contact-item">
          <h3>Email</h3>
          <p>abcd@gmail.com</p>
        </div>

        <div className="contact-item">
          <h3>GitHub</h3>

          <a
            href="https://github.com/lazybihh"
            target="_blank"
            rel="noreferrer"
          >
            github.com/lazybihh
          </a>

        </div>

        <div className="contact-item">
          <h3>Location</h3>
          <p>Delhi, India</p>
        </div>

      </div>

    </section>
  );
}

export default Contact;