import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Trip Splitter</h2>

      <div>
        <NavLink to="/">Expenses</NavLink>
        {" | "}
        <NavLink to="/expenses/new">Add Expense</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;