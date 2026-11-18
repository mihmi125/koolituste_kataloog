import "./CourseCard.css"

function CourseCard({ title, description, duration, price, category, instructor }) {
    return(
        <article className="course-card">
            <div className="card-category">{category}</div>
            <h3 className="card-title">{title}</h3>
            <p className="card-description">{description}</p>
            <div className="card-details">
                <p><strong>Kestsus:</strong> {duration}</p>
                <p><strong>Koolitaja:</strong> {instructor}</p>
            </div>
            <div className="card-footer">
                <span className="card-price">{price}</span>
            </div>
        </article>
    )}

export default CourseCard;