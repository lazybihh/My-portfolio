import "./Hero.css";
import profile from "../../assets/image.jpg"; // Change to .png if your image is PNG

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-text">

        <h1>Hi, I'm Vansh Kumar</h1>

        <h2>Software Engineering Student</h2>

        <p>
          Passionate about web development and currently learning backend
          development. I enjoy building responsive websites and learning new
          technologies every day.
        </p>

        <div className="buttons">

          <a href="#projects" className="btn">
            View Projects
          </a>

          <a href="#contact" className="btn-outline">
            Contact
          </a>

        </div>

      </div>

      <div className="hero-image">

        <img src={profile} alt="Profile" />

      </div>

    </section>
  );
}

export default Hero;