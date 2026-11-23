import './App.css'
import Navbar from './components/Header/Navigation.jsx'
import Footer from './components/Footing/Footer.jsx'
import CategoryList from './components/Main/CategoryList.jsx'
import CourseList from './components/Main/CourseList.jsx'
import FeaturedCourses from './components/Main/FeaturedCourses.jsx'
import PageHeading from './components/Main/PageHeading.jsx'
import { courses, categories } from "./data/CourseData.js"

function App() {
  return (
    <div className="app">
      <Navbar />
      <main id="home">
        <PageHeading />
        <CategoryList categories={categories} />
        <FeaturedCourses courses={courses} />
        <CourseList courses={courses} />
      </main>
      <Footer />
    </div>
  )
}

export default App