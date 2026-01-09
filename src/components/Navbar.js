import React from "react";
function Navbar({ setPage }) {
  return (
    <nav className="navbar">
      <h2>B. Sivalakshmi</h2>
      <div>
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("about")}>About</button>
        <button onClick={() => setPage("skills")}>Skills</button>
        <button onClick={() => setPage("projects")}>Projects</button>
        <button onClick={() => setPage("resume")}>Resume</button>
        <button onClick={() => setPage("contact")}>Contact</button>
      </div>
    </nav>
  );
}

export default Navbar;

