import React from "react";

function App() {
  // Step 1: Create an array of students
  const students = [
    { id: 1, name: "Vandana" },
    { id: 2, name: "Hyma" },
    { id: 3, name: "Charisma" },
    { id: 4, name: "Kavya" },
    { id: 5, name: "Mounika" },
  ];

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Student List</h1>

      {/* Step 2: Render list using map() */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((student) => (
          <li key={student.id} style={{ padding: "5px" }}>
            {student.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;