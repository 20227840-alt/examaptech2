function App() {
  const studentName: string = "Virtues Layco";
  const course: string = "BS Information Technology";
  const isEnrolled: boolean = true;

  const subjects: string[] = [
    "Web Development",
    "Data Structures",
    "Database Systems",
    "Software Engineering",
  ];

  return (
    <>
      <h1>{studentName}</h1>
      <p>Course: {course}</p>
      <p>{isEnrolled ? "Student is enrolled" : "Student is not enrolled"}</p>

      <h3>Subjects</h3>
      <ul>
        {subjects.map((subject, index) => (
          <li key={index}>{subject}</li>
        ))}
      </ul>
    </>
  );
}

export default App;