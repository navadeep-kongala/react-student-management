import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Student Management</h2>
      <Link to="/">Home</Link> | 
      <Link to="/add">Add Student</Link>
    </nav>
  );
}

export default Navbar;