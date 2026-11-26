export default function ProjectCard({ project }) {
  const { title, category, description, image } = project;
  return (
    <article className="project-card">
      <img src={image} alt={title} />
      <div className="card-body">
        <span className="tag">{category}</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}