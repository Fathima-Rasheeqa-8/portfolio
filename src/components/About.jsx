import aboutImg from "../assets/images/about.png";

function About() {
  return (
    <section id="about" className="section">

      <h2>About Me</h2>

      <div className="about-container">

        {/* LEFT IMAGE */}
        <div className="about-image">
          <img src={aboutImg} alt="developer" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="glass-card about-text">

          <p>
            I'm Esakki Athi Vishnu, a passionate Front-End Developer
            focused on building modern, responsive and scalable web
            applications using React JS and modern web technologies.

            <br /><br />

            I work with technologies including React JS, JavaScript,
            MongoDB, SQL, Node.js and REST APIs to create complete
            full-stack solutions with clean UI and smooth user
            experience.

            <br /><br />

            I have experience developing and deploying real-world
            applications such as MERN stack healthcare systems with
            authentication, dashboards and appointment management.
            I enjoy transforming ideas into fully functional deployed
            web applications.

            <br /><br />

            Passionate about continuous learning and innovation,
            I constantly explore new technologies to improve my
            development skills and build impactful digital experiences.
          </p>

        </div>

      </div>

    </section>
  );
}

export default About;