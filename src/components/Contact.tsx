import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:mdaman960822@gmail.com" data-cursor="disable">
                mdaman960822@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+919608225424" data-cursor="disable">
                +91 96082 25424
              </a>
            </p>
            <h4>WhatsApp</h4>
            <p>
              <a
                href="https://wa.me/919608225424"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                +91 96082 25424
              </a>
            </p>
            <h4>Location</h4>
            <p>Lucknow, Uttar Pradesh, India</p>
          </div>
          <div className="contact-box">
            <h4>Profiles</h4>
            <a
              href="https://github.com/mdaman960822-netizen"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/md-aman-674642459"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="https://leetcode.com/u/aman9608"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LeetCode <MdArrowOutward />
            </a>
            <a
              href="https://wa.me/919608225424"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              WhatsApp <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Md Amanullah</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
