function About() {
  return (
    <section className="page-section container about-section">
      <h2>About Me</h2>

      <p className="about-intro">
        I’m a Digital Media student at the University of Central Florida with a
        focus on UX design, front-end development, and digital marketing. I enjoy
        combining creativity with strategy to create thoughtful, user-centered
        digital experiences.
      </p>

      <div className="about-grid">
        {/* SKILLS */}
        <div>
          <h3>Skills</h3>
          <div className="skills">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Figma</span>
            <span>Adobe Creative Cloud</span>
            <span>UX Research</span>
            <span>SEO</span>
          </div>
        </div>

        {/* INTERESTS */}
        <div>
          <h3>Interests</h3>
          <p>
            I enjoy design, branding, content creation, and building digital
            projects that are both functional and visually engaging. I’m
            especially interested in creating experiences that feel intuitive
            and meaningful for users.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;