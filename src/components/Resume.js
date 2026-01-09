import React from "react";

function Resume() {
  const today = new Date().toLocaleDateString();

  return (
    <div className="resume-container">
      <div className="resume">
        <h1>B. Sivalakshmi</h1>
        <p>Email: sivalakshmib@gmail.com | Phone: 9987652455</p>
        <p>Location: Guntur</p>
        <hr />

        <h2>Education</h2>
        <p>B.Tech - Computer Science Engineering</p>
        <p>KKR & KSR Institute of Technology and Sciences</p>

        <h2>Technical Skills</h2>
        <ul>
          <li>React JS</li>
          <li>HTML</li>
          <li>Python</li>
          <li>ADSA</li>
        </ul>

        <h2>Projects</h2>
        <p><b>Todo App:</b> React based task management application.</p>
        <p><b>Weather App:</b> Weather information display.</p>

        
        <h2>Declaration</h2>
        <p>
          I hereby declare that the above information is true and correct
          to the best of my knowledge and belief.
        </p>

        <div className="resume-footer">
          <p><b>Place:</b> Guntur</p>
          <p><b>Date:</b> {today}</p>
          <p className="signature">Signature:B.Sivalakshmi</p>
        </div>
      </div>
    </div>
  );
}

export default Resume;
