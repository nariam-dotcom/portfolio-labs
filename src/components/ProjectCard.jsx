export default function ProjectCard({ project }) {
  const { title, Category, Description, image } = project;
  return (
    <article className="project-card">
      <img src={image} alt={title} />
      <div className="card-body">
        <span className="tag">{Category}</span>
        <h3>{title}</h3>
        <p>{Description}</p>
      </div>
    </article>
  );
}