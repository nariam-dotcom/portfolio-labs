import { useState } from "react";

const empty = { title: "", category: "", description: "", image: "" };

export default function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState(empty);
  const [error, setError] = useState("");

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      setError("Title and description are required.");
      return;
    }
    onAddProject({
      ...formData,
      image: formData.image || "https://picsum.photos/600/400",
    });
    setFormData(empty);
    setError("");
  }

  return (
    <form onSubmit={handleSubmit} className="project-form">
      <h2>Add a Project</h2>
      {error && <p role="alert" className="error">{error}</p>}
      <label>Title
        <input name="title" value={formData.title} onChange={handleChange} />
      </label>
      <label>Category
        <input name="category" value={formData.category} onChange={handleChange} />
      </label>
      <label>Image URL
        <input name="image" value={formData.image} onChange={handleChange} />
      </label>
      <label>Description
        <textarea name="description" value={formData.description} onChange={handleChange} />
      </label>
      <button type="submit">Add Project</button>
    </form>
  );
}