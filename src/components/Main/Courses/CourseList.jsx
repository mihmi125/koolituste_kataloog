import CourseCard from './CourseCard.jsx'
import './CourseList.css'

function CourseList({ courses }) {
    return(
        <section id="courses" className="courses-section">
            <div className="section-header">
                <h2>Kõik koolitused</h2>
                <p>Tutvu meie täieliku koolituskavaga</p>
            </div>
            {courses.length === 0 && (
                <p className="no-results">Sobivaid koolitusi ei leitud. Proovi muuta otsingut või filtrit.</p>
            )}
            <div className="courses-grid">
                {courses.map((course) => (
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

export default CourseList;