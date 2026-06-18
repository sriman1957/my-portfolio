import "./Contact.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact</h2>
      
      <div className="contact-icons">

        <a
          href="https://github.com/sriman1957"
          target="_blank"
          rel="noreferrer"
          className="github"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/srimannarayanak/"
          target="_blank"
          rel="noreferrer"
          className="linkedin"
        >
          <FaLinkedin />
        </a>

        <a
          href="mailto:srimank1905@gmail.com"
          className="email"
        >
          <FaEnvelope />
        </a>

      </div>
    </section>
  );
}

export default Contact;