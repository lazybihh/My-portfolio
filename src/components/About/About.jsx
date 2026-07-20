import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <h2 className="section-title">About Me</h2>

      <div className="about-card">

        <p>
          Hello! I'm <span>Vansh kumar</span>, an 18-year-old aspiring Software
          Engineer from Delhi. I recently completed my Class 12 from
          <strong> SGTB Khalsa Boys School</strong>.
        </p>

        <p>
          I am currently pursuing a coding course at
          <strong> Webmonk</strong>, where I'm learning modern web
          development and improving my programming skills every day.
        </p>

        <p>
          I have experience with <span>HTML, CSS, JavaScript, React.js,
          Node.js, Python, SQL</span>, and basic Database Management.
          Right now, I'm learning Backend Development to become a
          Full Stack Developer.
        </p>

        <p>
          I enjoy building websites, creating useful projects, and
          continuously learning new technologies.
        </p>

      </div>

    </section>
  );
}

export default About;