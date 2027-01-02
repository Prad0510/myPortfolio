
function Skills() {
  const skillCategories = [
    {
      number: "01",
      title: "Programming Languages",
      skills: ["Python", "Java", "JavaScript", "C", "SQL"]
    },
    {
      number: "02",
      title: "Backend Development",
      skills: [
        "Node.js", "FastAPI", "Flask",
        "REST APIs", "Express.js", "Spring Boot"
      ]
    },
    {
      number: "03",
      title: "AI & Machine Learning",
      skills: [
        "LLM", "Natural Language Processing",
        "TensorFlow", "PyTorch", "Pandas", "NumPy"
      ]
    },
    {
      number: "04",
      title: "Databases & Tools",
      skills: [
        "PostgreSQL", "MySQL", "Supabase",
        "Redis", "Kafka", "Docker", "Git"
      ]
    }
  ];

  return (
    <section className="skills" id="skills">

      <div className="skills-heading">
        <p className="section-label">02 / EXPERTISE</p>
        <h2>Tools I work with.</h2>
        <p>
          Technologies and tools I use to build,
          experiment, and solve problems.
        </p>
      </div>

      <div className="skills-list">
        {skillCategories.map((category) => (
          <div className="skill-row" key={category.number}>

            <span className="skill-number">
              {category.number}
            </span>

            <h3 className="skill-category-title">
              {category.title}
            </h3>

            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;
