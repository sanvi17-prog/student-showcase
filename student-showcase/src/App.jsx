import Header from "./components/Header";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const students = [
  {
    id: 1,
    name: "Sanvi Mhatre",
    course: "Computer Engineering",
    year: "Third Year",
    email: "sanvi@example.com",
    skills: ["Java", "React", "JavaScript"],
    interests: ["Web Development", "Problem Solving"],
    about: "Passionate about building creative web applications and learning new technologies.",
  },
  {
    id: 2,
    name: "Karan Luthra",
    course: "Information Technology",
    year: "Second Year",
    email: "karan@example.com",
    skills: ["Python", "HTML", "CSS"],
    interests: ["Artificial Intelligence", "Data Science"],
    about: "Interested in exploring technology and developing innovative solutions.",
  },
  {
    id: 3,
    name: "Prerna Sharma",
    course: "Computer Science",
    year: "Third Year",
    email: "Prerna@example.com",
    skills: ["C++", "Java", "SQL"],
    interests: ["Cybersecurity", "Software Development"],
    about: "Enjoys solving technical challenges and exploring software development.",
  },
];

  return (
    <div className="app">
      <Header />

      <main>
        <StudentList students={students} />
      </main>
    </div>
  );
}

export default App;