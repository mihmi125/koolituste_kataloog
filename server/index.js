import express from "express"
import cors from "cors"
import { courses as initialCourses } from "../src/data/CourseData.js"

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let courses = [...initialCourses];

app.get("/api/courses", (req, res) => {
  res.json(courses);
});

app.post("/api/courses", (req, res) => {
  const { title, description, duration, price, category, instructor, isFeatured } = req.body;
  
  if (!title) {
    return res.status(400).json({ error: "Kursuse pealkiri on kohustuslik" });
  }

  const newCourse = {
    id: courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1,
    title,
    description: description || "",
    duration: duration || "10 tundi",
    price: price || "Tasuta",
    category: category || "Veebiarendus",
    instructor: instructor || "Määramata",
    isFeatured: Boolean(isFeatured)
  };

  courses.push(newCourse);
  res.status(201).json(newCourse);
});

app.listen(PORT, () => {
  console.log(`Server töötab: http://localhost:${PORT}`);
});
