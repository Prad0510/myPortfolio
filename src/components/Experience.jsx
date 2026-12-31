
function Experience() {
  const experience = [
    {
      role: "App Development Intern",
      company: "DreamVentz (EpicGenz Ventures Pvt. Ltd.)",
      period: "Jan 2026 — Apr 2026",
      type: "Internship",
      responsibilities: [
        "Implemented vendor-side login functionality using Flutter, Dart and Supabase Authentication.",
        "Developed vendor-side inventory management with CRUD operations, integrating Supabase to manage inventory data.",
        "Designed and styled customer-facing category cards for services, contributing to the application's user interface.",
        "Collaborated with a 4-member development team to build vendor-facing and customer-facing features for an event-management application."
      ],
      technologies: ["Flutter", "Dart", "Supabase", "Supabase Authentication", "CRUD"]
    }
  ];

  return (
    <section className="experience" id="experience">

      <div className="experience-heading">
        <p className="section-label">WHERE I'VE WORKED</p>
        <h2>Experience.</h2>
        <p>
          My journey of learning, collaborating and
          building through practical experience.
        </p>
      </div>

      <div className="experience-timeline">
        {experience.map((item) => (
          <div className="experience-item" key={item.company}>

            <div className="experience-date">
              <span>{item.period}</span>
              <span className="experience-type">{item.type}</span>
            </div>

            <div className="experience-content">
              <h3>{item.role}</h3>

              <p className="experience-company">
                {item.company}
              </p>

              <ul className="experience-points">
                {item.responsibilities.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>

              <div className="experience-tech">
                {item.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Experience;
