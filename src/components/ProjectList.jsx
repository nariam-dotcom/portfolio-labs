import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects }) {
  if (projects.length === 0) return <p className = "empty-state">No projects match your search.</p>;
  return (
    <section className="project-grid">
      {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
    </section>
  );
}
