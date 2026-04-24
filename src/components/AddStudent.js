import { useState } from "react";

function AddStudent() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Student Added: ${name}, Age: ${age}`);
  };

  return (
    <div>
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input 
          type="number" 
          placeholder="Age"
          onChange={(e) => setAge(e.target.value)}
        />

        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddStudent;