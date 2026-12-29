import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> achievements
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science & Engineering</h4>
                <h5>Integral University, Lucknow</h5>
              </div>
              <h3>2027</h3>
            </div>
            <p>
              Expected Graduation: 2027 — CGPA: 7.5 / 10. Core focus on
              Object-Oriented Programming, Computer Networks, SQL, PostgreSQL,
              Linux, and software development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Kabaddi Team Captain — 1st Position</h4>
                <h5>College-Level Kabaddi Tournament</h5>
              </div>
              <h3>1ST</h3>
            </div>
            <p>
              Led college Kabaddi team as Captain and secured 1st position in
              the college-level Kabaddi tournament, demonstrating leadership and
              teamwork under pressure.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Class XII (Senior Secondary)</h4>
                <h5>Senior Secondary Education</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>Completed Class XII (Senior Secondary) in 2023.</p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Class X (Secondary)</h4>
                <h5>Secondary Education</h5>
              </div>
              <h3>2021</h3>
            </div>
            <p>Completed Class X (Secondary) in 2021.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
