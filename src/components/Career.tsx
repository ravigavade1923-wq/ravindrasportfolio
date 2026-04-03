import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer</h4>
                <h5>Axelyne LLP</h5>
              </div>
              <h5>3Months , Pune</h5>
              <h5>Nov 1,2025 - feb 10,2026</h5>
            </div>
            <p>
              I was recently working as a Web Developer at Axelyne LLP, where I am responsible for creating and maintaining responsive and user-friendly websites.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Fullstack Developer</h4>
                <h5>Majestic Realities</h5>
                <h5>Now</h5>
              </div>
            </div>
            <p>
              I am currently working as a Fullstack Developer, where I am responsible for building and maintaining dynamic websites with backend dashboards. I create efficient and user-friendly admin interfaces that allow businesses to easily update and maintain their websites. My focus is on delivering seamless functionality and strong performance while ensuring a great user experience for both website visitors and administrators.
            </p>
          </div>
          {/* <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Consultant</h4>
                <h5>Genpact Headstrong </h5>
              </div>
              <h3>2016–17</h3>
            </div>
            <p>
              Sep 2016 – Nov 2017. Developed and maintained WCF services consumed
              by the UI; deployment support across environments; NUnit tests and
              coverage; bug fixes from QA and users; database work.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Sf Engineer</h4>
                <h5>Infogain</h5>
              </div>
              <h3>2013-16</h3>
            </div>
            <p>
              Software engineering across enterprise projects, contributing to
              design, development, and delivery of business applications.
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Career;
