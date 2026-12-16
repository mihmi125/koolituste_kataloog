function AddCourseForm({ categories, onCourseAdded }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.target));
    data.isFeatured = e.target.isFeatured.checked;

    fetch("http://localhost:3001/api/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })
      .then((res) => res.json())
      .then((createdCourse) => {
        onCourseAdded(createdCourse);
        e.target.reset();
      })
      .catch((err) => console.error("Viga:", err));
  };

  return (
    <form onSubmit={handleSubmit} className="add-course-form">
      <h3>Lisa uus kursus</h3>
      <input name="title" placeholder="Kursuse pealkiri *" required />
      <input name="description" placeholder="Kirjeldus" />
      <input name="duration" placeholder="Kestus (nt 24 tundi)" />
      <input name="price" placeholder="Hind (nt 350 €)" />
      <select name="category">
        {categories.filter((cat) => cat !== "Kõik").map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      <input name="instructor" placeholder="Koolitaja" />
      <label>
        <input type="checkbox" name="isFeatured" />
        Esiletõstetud kursus
      </label>
      <button type="submit">Lisa kursus</button>
    </form>
  );
}

export default AddCourseForm;