const experiences = [
  {
    role: 'Unreal Engine Developer Intern',
    company: 'Akiyam Solutions Pvt. Ltd.',
    location: 'Vadodara',
    period: 'Jun 2026 – Dec 2026',
    highlights: [
      'Integrated plugins into Unreal Engine projects using Blueprints, including AI-driven NPC functionality.',
      "Implemented assigned project requirements following the team's development workflows.",
      'Collaborated with team members to support project objectives and deliverables.',
    ],
    tags: ['Unreal Engine', 'Blueprints', 'AI NPCs', 'Plugin Integration'],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '4rem' }} data-aos="fade-up">
          Work <span className="gradient-text">Experience</span>
        </h2>

        <div className="experience-list">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="experience-card glass-card"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="experience-header">
                <div>
                  <h3 className="experience-role">{exp.role}</h3>
                  <p className="experience-company">
                    {exp.company} &bull; {exp.location}
                  </p>
                </div>
                <span className="experience-period">{exp.period}</span>
              </div>

              <ul className="experience-bullets">
                {exp.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <div className="project-tags" style={{ marginBottom: 0 }}>
                {exp.tags.map((tag, i) => (
                  <span key={i} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
