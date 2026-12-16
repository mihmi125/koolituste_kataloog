import { useState, useContext, useRef, useEffect } from "react"
import './App.css'
import Navbar from './components/Header/Navigation.jsx'
import Footer from './components/Footing/Footer.jsx'
import CategoryList from './components/Main/CategoryList/CategoryList.jsx'
import CourseList from './components/Main/Courses/CourseList.jsx'
import FeaturedCourses from './components/Main/Courses/FeaturedCourses.jsx'
import PageHeading from './components/Main/PageHeading/PageHeading.jsx'
import Search from "./components/Main/Search/Search.jsx"
import { categories } from "./data/CourseData.js"
import { FavoritesContext } from "./context/FavoritesContext.jsx"
import AddCourseForm from "./components/Main/AddCourseForm.jsx"

function App() {
  const [courses, setCourses] = useState([]);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Kõik");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const { favorites } = useContext(FavoritesContext);
  const lastSearchRef = useRef("");
  const handleCourseAdded = (newCourse) => {
  setCourses((prevCourses) => [...prevCourses, newCourse]);
  };

  useEffect(() => {
    fetch("http://localhost:3001/api/courses")
      .then((response) => response.json())
      .then((data) => setCourses(data))
      .catch((error) => console.error("Andmete laadimine ebaõnnestus:", error));
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(query.toLowerCase()) &&
    (selectedCategory === "Kõik" || course.category === selectedCategory) &&
    (!onlyFavorites || favorites.includes(course.id))
  );

  return (
    <div className="app">
      <Navbar />
      <main id="home">
        <PageHeading />
        <CategoryList
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
          onlyFavorites={onlyFavorites}
          onToggleFavorites={() => setOnlyFavorites((current) => !current)}
          lastSearchRef={lastSearchRef}
          setQuery={setQuery}
        />
        <Search query={query} setQuery={setQuery} lastSearchRef={lastSearchRef} />
        {query === "" && <FeaturedCourses courses={courses} />}
        <AddCourseForm categories={categories} onCourseAdded={handleCourseAdded} />
        <CourseList courses={filteredCourses} />
      </main>
      <Footer />
    </div>
  )
}

export default App