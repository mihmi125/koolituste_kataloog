import "./CategoryList.css";

function CategoryList({ categories }) {
  return (
    <section id="categories" className="category-section">
      <h2>Koolituste kategooriad</h2>
      <div className="category-badges">
        {categories.map((category, index) => (
          <span key={index} className="category-badge">
            {category}
          </span>
        ))}
      </div>
    </section>
  )}

export default CategoryList;