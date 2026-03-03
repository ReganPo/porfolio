import "./Projects.css";

const PROJECTS = [
  {
    name: "Deaf Assist App",
    description: "Inclusive app for sign language communication.",
    status: "under development",
    repo: "https://github.com/ReganPo/deaf-assist",
  },
  {
    name: "Screen Mirroring System",
    description: "Real-time display sharing between devices.",
    status: "in progress",
    repo: "https://github.com/ReganPo", // fallback to profile
  },
  {
    name: "Marketplace App",
    description: "E-commerce platform for buying and selling goods.",
    status: "under development",
    repo: "https://github.com/ReganPo", // fallback
  },
  {
    name: "Portfolio Website",
    description: "Built with React & Django.",
    repo: "https://github.com/ReganPo/portfolio",
  },
];

function Projects() {
  return (
    <section id="projects" className="centered-section">
      <h2>Projects</h2>

      <div className="centered-content projects">
        {PROJECTS.map((p, idx) => (
          <div className="project-card" key={idx}>
            <h3>
              {p.name}{' '}
              {p.status && <span className="status">({p.status})</span>}
            </h3>
            <p>{p.description}</p>
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="github-link"
                onClick={async (e) => {
                  e.preventDefault();
                  try {
                    const res = await fetch(p.repo, { method: "HEAD" });
                    if (res.ok) {
                      window.open(p.repo, "_blank");
                    } else {
                      // fallback to profile if repo missing
                      window.open("https://github.com/ReganPo", "_blank");
                    }
                  } catch {
                    window.open("https://github.com/ReganPo", "_blank");
                  }
                }}
              >
                🐙 View on GitHub
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
