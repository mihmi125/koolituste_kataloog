import CourseCard from './CourseCard.jsx'
import "./FeaturedCourses.css"

function FeaturedCourses({ courses }) {
  const featured = courses.filter((course) => course.isFeatured)

  return (
    <section id="featured" className="featured-section">
      <div className="section-header">
        <h2>Populaarsed koolitused</h2>
        <p>Enim nõutud koolitused sel hooajal</p>
      </div>
      <div className="courses-grid">
        {featured.map((course) => (
          <CourseCard
            key={course.id}
            id={course.id}
            title={course.title}
            description={course.description}
            duration={course.duration}
            price={course.price}
            category={course.category}
            instructor={course.instructor}
          />
        ))}
      </div>
    </section>
  )}

export default FeaturedCourses;