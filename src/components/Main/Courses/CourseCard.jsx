import { useContext } from "react"
import { FavoritesContext } from "../../../context/FavoritesContext.jsx"
import "./CourseCard.css"

function CourseCard({ id, title, description, duration, price, category, instructor }) {
    const { favorites, toggleFavorite } = useContext(FavoritesContext)
    const isFavorite = favorites.includes(id)

    return(
        <article className="course-card">
            <div className="card-category">{category}</div>
            <h3 className="card-title">{title}</h3>
            <p className="card-description">{description}</p>
            <div className="card-details">
                <p><strong>Kestus:</strong> {duration}</p>
                <p><strong>Koolitaja:</strong> {instructor}</p>
            </div>
            <div className="card-footer">
                <span className="card-price">{price}</span>
                <button
                    type="button"
                    className={`btn-fav ${isFavorite ? "active" : ""}`}
                    aria-pressed={isFavorite}
                    onClick={() => toggleFavorite(id)}
                >
                    {isFavorite ? "Lemmik" : "Lisa lemmikuks"}
                </button>
            </div>
        </article>
    )}

export default CourseCard;
