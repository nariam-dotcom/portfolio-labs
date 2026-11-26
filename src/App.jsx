import { useState } from "react";
import initialProjects  from "./data/projects";
import Header from "./components/Header";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import "./App.css";

export default function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState("");

  function handleAddProject(newProject) {
    setProjects((prev) => [{ ...newProject, id: Date.now() }, ...prev]);
  }

  const filteredProjects = projects.filter((p) =>
    `${p.title} ${p.category}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <main>
        <section className ="hero">
          <h1>MY WORK</h1>
          <p>A showcase of some of the projects i have done</p>
        </section>
        <ProjectForm onAddProject={handleAddProject} />
        <ProjectList projects={filteredProjects} />
      </main>
    </>
  );
}