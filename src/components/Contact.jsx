import { FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="section">

      <h2>Contact</h2>

      <div className="glass-card contact-card">

        <p>Email : aathivishnu2006@gmail.com</p>

        <p>Phone : 7708251355</p>

        <div className="social-icons">

          <FaGithub />

          <FaLinkedin />

        </div>

      </div>

    </section>
  );
}

export default Contact;