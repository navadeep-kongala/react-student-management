import { useState } from "react";

function StudentList() {
  const [students, setStudents] = useState([
    { id: 1, name: "Navadeep", age: 19 },
  ]);

  return (
    <div>
      <h2>Student List</h2>

      {students.map((s) => (
        <div key={s.id}>
          <p>{s.name} - {s.age}</p>
        </div>
      ))}
    </div>
  );
}

export default StudentList;