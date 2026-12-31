function Skills(){
    const skillCategories = [
        {
            title: "Programming Languages", 
            skills: ["Python", "Java", "JavaScript", "C", "SQL"]
        },
        {
            title: "Backend Development", 
            skills: ["Node.js", "FastAPI", "Flask", "REST APIs","Express.js", "Spring Boot"]
        },
        {
            title: "AI & Machine Learning",
            skills: ["LLM", "Natural Language Processing", "TensorFlow", "PyTorch", "Pandas", "Numpy"]
        },
        {
            title: "Databases & Tools",
            skills: ["PostgreSQL", "MySQL", "Supabase", "Redis", "Kafka", "Docker", "Git"]
        }
    ];

    return(
        <section className="skills" id="skills">
            <div className="skills-heading">
                <p className="section-label">WHAT I WORK WITH</p>
                <h2>My Technical Skills</h2>
                <p>
                    Technologies and tools I use to build,
                    experiment, and solve problems.
                </p>
            </div>

            <div className="skills-grid">
                {skillCategories.map((category, index) => (
                    <div key={index} className="skill-card">
                        <h3>{category.title}</h3>
                        <div className="skill-tags">
                            {category.skills.map((skill) => (
                                <span key={skill} className="skill-tag">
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