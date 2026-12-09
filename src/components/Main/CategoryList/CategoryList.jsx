import { Fragment } from "react";
import "./CategoryList.css";

function CategoryList({ categories, selected, onSelect, onlyFavorites, onToggleFavorites, lastSearchRef, setQuery }) {
  return (
    <section id="categories" className="category-section">
      <h2>Koolituste kategooriad</h2>
      <div className="category-badges">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`category-badge ${category === selected ? "active" : ""}`}
            aria-pressed={category === selected}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        ))}
        <Fragment>
          <button
            type="button"
            className={`category-badge fav-filter ${onlyFavorites ? "active" : ""}`}
            aria-pressed={onlyFavorites}
            onClick={onToggleFavorites}
          >
            Ainult lemmikud
          </button>
          <button
            type="button"
            className="category-badge"
            onClick={() => setQuery(lastSearchRef.current)}
          >
            Taasta viimane otsing
          </button>
        </Fragment>
      </div>
    </section>
  )}

export default CategoryList;