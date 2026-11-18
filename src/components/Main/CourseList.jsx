import CourseCard from './CourseCard.jsx'
import './CourseCard.css'

function CourseList({ courses }) {
    return(
        <section id="courses" className="courses-section">
            <div className="section-header">
                <h2>Kõik koolitused</h2>
                <p>Tutvu meie täieliku koolituskavaga</p>
            </div>
            <div className="courses-grid">
                {courses.map((course) => (
                    <CourseCard
                    key={course.id}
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

export default CourseList;