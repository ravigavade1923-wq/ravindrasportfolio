import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="https://www.linkedin.com/in/ravindra-gavade-48b83839b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — ravindra-gavade
              </a>
            </p>
            <h4>Education</h4>
            <p>
              B.Sc Computer Science  , Shivraj College Gadhinglaj -- 2022-2025 
            </p>
            <p>Currenty Pursuing :<br /> 
            MCA ,  TKIET , Warana University --2025
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <br />
            <a
              href="https://github.com/ravigavade1923-wq"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <br />
            <a
              href="https://www.linkedin.com/in/ravindra-gavade-48b83839b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
        <br />
            <a
              href="https://www.instagram.com/offx.rav_ii?igsh=bnFxZ2NyOWxlYTMz"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Ravindra Gavade</span>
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
