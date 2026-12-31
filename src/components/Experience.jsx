
import { useState } from "react";

function Experience() {
  const [expanded, setExpanded] = useState(false);

  const experience = {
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
    technologies: [
      "Flutter",
      "Dart",
      "Supabase",
      "Supabase Authentication",
      "CRUD"
    ]
  };

  return (
    <section className="experience" id="experience">

      <div className="experience-heading">
        <p className="section-label">WHERE I'VE WORKED</p>
        <h2>Experience.</h2>
        <p>
          A journey of learning, collaborating and
          building through practical experience.
        </p>
      </div>

      <div className="experience-timeline">

        <div className="experience-item">

          <div className="experience-date">
            <span>{experience.period}</span>
            <span className="experience-type">
              {experience.type}
            </span>
          </div>

          <div className="experience-content">

            <p className="experience-company">
              {experience.company}
            </p>

            <h3>{experience.role}</h3>

            <button
              className="experience-toggle"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
            >
              {expanded ? "Hide details" : "View details"}
              <span>{expanded ? "−" : "+"}</span>
            </button>

            {expanded && (
              <div className="experience-details">

                <ul className="experience-points">
                  {experience.responsibilities.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>

                <div className="experience-tech">
                  {experience.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

              </div>
            )}

          </div>

        </div>
      </div>

    </section>
  );
}

export default Experience;
