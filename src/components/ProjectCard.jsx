function ProjectCard({ title, description, image, liveLink }) {
  return (
    <div className="project-card">
      <img src={image} alt={title} className="project-image" />

      <div className="project-content">
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="project-links">
          <a
            href={liveLink}
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            View Case Study
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;