
function Projects() {
  const projects = [
    {
      number: "01",
      title: "Aura Voice CX Agent",
      category: "AI / Voice Automation",
      description:
        "Built an AI-powered voice support agent to automate customer queries using conversational AI and real-time audio processing.",
      technologies: ["Python", "FastAPI", "React", "Gemini API"],
      link: "https://aura-voice-agent-three.vercel.app/",
      linkLabel: "View Live Demo ↗",
      image: "/aura-preview.jpeg",
    },
    {
      number: "02",
      title: "MyJob",
      category: "AI / NLP / Automation",
      description:
        "Developed a personalized job discovery system that extracts resume information from PDFs, combines rule-based and semantic matching, and uses HDBSCAN clustering to identify promising job opportunities. Delivers recommendations through Telegram.",
      technologies: [
        "Python",
        "PDF Extraction",
        "Semantic Matching",
        "HDBSCAN",
        "Telegram Bot API",
      ],
      link: "https://t.me/MyJobPradnya2026Bot",
      linkLabel: "Try on Telegram ↗",
    },
    {
      number: "03",
      title: "ApexLedger",
      category: "Backend Engineering",
      description:
        "Developed a transaction ledger with ACID guarantees, concurrency control, rate limiting, and event-driven architecture.",
      technologies: [
        "Java",
        "Spring Boot",
        "PostgreSQL",
        "Redis",
        "Kafka",
      ],
      link: "https://github.com/Prad0510/apexledger-core",
      linkLabel: "View GitHub ↗",
    },
    {
      number: "04",
      title: "CampusHire",
      category: "Full Stack Development",
      description:
        "Developed a campus placement platform with a backend API, frontend interface, and relational database.",
      technologies: [
        "Node.js",
        "Express",
        "React",
        "PostgreSQL",
      ],
      link: "https://github.com/Prad0510/CampusHire",
      linkLabel: "View GitHub ↗",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-heading">
        <h2>Things I've Built.</h2>
        <p>
          A collection of ideas, experiments and
          engineering projects I've brought to life.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <div className="project-item" key={project.title}>
            <span className="project-number">
              {project.number}
            </span>

            <div className="project-main">
              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            
{project.image ? (
  <a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="project-image-link"
    aria-label={`View ${project.title} live demo`}
  >
    <img
      src={project.image}
      alt={`${project.title} interface`}
    />
    <span>View Live Demo ↗</span>
  </a>
) : (
  <a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="project-link"
  >
    {project.linkLabel}
  </a>
)}

          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
