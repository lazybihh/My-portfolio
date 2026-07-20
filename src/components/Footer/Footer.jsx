import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <h2>Vansh kumar</h2>

      <p className="footer-role">
        Software Engineering Student
      </p>

      <div className="footer-links">

        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>

      </div>

      <div className="footer-contact">

        <p>📧 abcd@gmail.com</p>

        <p>
          🐙
          <a
            href="https://github.com/lazybihh"
            target="_blank"
            rel="noreferrer"
          >
            github.com/lazybihh
          </a>
        </p>

        <p>📍 Delhi, India</p>

      </div>

      <p className="quote">
        "Learning, Building, Growing."
      </p>

      <hr />

      <p className="copyright">
        © 2026 Vansh kumar | Made with ❤️ using React.js
      </p>

    </footer>
  );
}

export default Footer;