import propic from '../Asset/propic/MainPropic.png';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-image" data-aos="fade-right">
            <div className="image-wrapper">
              <img src={propic} alt="Vishal" className="profile-img" />
              <div className="image-border"></div>
            </div>
          </div>
          <div className="about-content" data-aos="fade-left">
            <h2 className="section-title">My <span className="gradient-text">Journey</span></h2>
            <p className="about-text">
              <strong>Summary:</strong> Computer Science student focused on game development with <strong>Unreal Engine and C++</strong>, backed by original Game Design Documents and 3D work in Blender. Also builds interactive React applications, seeking opportunities to apply technical and creative skills in game development.
            </p>
            <div className="education-section" style={{marginTop: '2rem', marginBottom: '1.5rem'}}>
              <h3 style={{color: 'var(--accent-primary)', marginBottom: '1rem', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '1px'}}>Education</h3>
              
              <div className="edu-item" style={{marginBottom: '1rem'}}>
                <h4 style={{fontSize: '1.1rem', color: 'var(--text-primary)'}}>Bachelor of Technology (B.Tech), Computer Science and Engineering</h4>
                <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>SAGE University, Indore &bull; 2024 – Present &bull; CGPA: 7.3 / 10</p>
              </div>

              <div className="edu-item" style={{marginBottom: '1rem'}}>
                <h4 style={{fontSize: '1.1rem', color: 'var(--text-primary)'}}>Class 12th (CBSE)</h4>
                <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>Kendriya Vidyalaya &bull; 2024</p>
              </div>

              <div className="edu-item">
                <h4 style={{fontSize: '1.1rem', color: 'var(--text-primary)'}}>Class 10th (CBSE)</h4>
                <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>Kendriya Vidyalaya &bull; 2022</p>
              </div>
            </div>
            <p className="about-text">
              <strong>Interests &amp; Extracurriculars:</strong> Beyond coding, I am deeply involved in 3D Environment Design, Sketching, Concept Art, Chess, Learning Japanese, and exploring Indie Games and Creative Projects.
            </p>
            <div className="stats-grid">
              <div className="stat-card glass-card" data-aos="fade-up" data-aos-delay="100">
                <h3>6 Mos</h3>
                <p>Unreal Engine Intern</p>
              </div>
              <div className="stat-card glass-card" data-aos="fade-up" data-aos-delay="200">
                <h3>5+</h3>
                <p>Projects</p>
              </div>
              <div className="stat-card glass-card" data-aos="fade-up" data-aos-delay="300">
                <h3>7.3</h3>
                <p>B.Tech CGPA</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
