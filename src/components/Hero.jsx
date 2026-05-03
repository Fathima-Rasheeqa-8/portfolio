import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";

import profile from "../assets/images/profile.jpg";

function Hero() {
  return (
    <section className="hero">

      <div className="gradient1"></div>
      <div className="gradient2"></div>

      <div className="hero-container">

        {/* LEFT CONTENT */}

        <motion.div
          className="hero-content"
          initial={{ opacity:0, x:-50 }}
          animate={{ opacity:1, x:0 }}
          transition={{ duration:1 }}
        >

          <p className="small-title">
            FRONT-END DEVELOPER
          </p>

          <h1>
            Hi, I'm <span>Esakki Athi Vishnu</span>
          </h1>

          <div className="typing-text">

            <ReactTyped
              strings={[
                "React JS Developer",
                "Frontend Developer",
                "MERN Stack Enthusiast",
                "UI Designer"
              ]}
              typeSpeed={70}
              backSpeed={40}
              loop
            />

          </div>

          <p className="hero-description">
            Passionate about building modern, responsive and scalable
            web applications with elegant UI and smooth user experience.
          </p>

          <div className="hero-buttons">

            <button>
              View Projects
            </button>

            <a
              href="/resume.pdf"
              download
              className="resume-btn"
            >
              Download Resume
            </a>

          </div>

        </motion.div>

        {/* RIGHT IMAGE */}

        <motion.div
          className="hero-image"
          initial={{ opacity:0, x:50 }}
          animate={{ opacity:1, x:0 }}
          transition={{ duration:1 }}
        >

          <div className="image-glow"></div>

          <img
            src={profile}
            alt="profile"
          />

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;