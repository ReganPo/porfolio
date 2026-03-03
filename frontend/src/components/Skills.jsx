import "./Skills.css";

function Skills() {
  return (
    <section id="skills" className="centered-section" data-aos="fade-down-left">
      <h2>Skills</h2>

      <div className="centered-content skills-grid">
        <div className="skill-card">
          <span>⚛️</span>
          <h3>React</h3>
        </div>

        <div className="skill-card">
          <span>🐍</span>
          <h3>Python</h3>
      
        </div>

        <div className="skill-card">
          <span>☕</span>
          <h3>Java</h3>
        </div>

        <div className="skill-card">
          <span>🐍</span>
          <h3>Django</h3>
        </div>

        <div className="skill-card">
          <span>🧠</span>
          <h3>AI & ML</h3>
        </div>

        <div className="skill-card">
          <span>🛢️</span>
          <h3>Databases</h3>
        </div>

        <div className="skill-card">
          <span>🌐</span>
          <h3>Web APIs</h3>
        </div>

        <div className="skill-card">
          <span>🔒</span>
          <h3>Security</h3>
        </div>
      </div>
    </section>
  );
}

export default Skills;
