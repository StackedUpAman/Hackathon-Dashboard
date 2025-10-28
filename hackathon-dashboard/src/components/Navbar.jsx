import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-3 bg-black text-red-600">
      <h2 className="font-bold text-3xl">
        Hackathon<br></br>Dashboard
      </h2>
      <div className="flex justify-around w-lvw">
        <Link to="/">Dashboard</Link>
        <Link to="/teams">Teams</Link>
        <Link to="/announcements">Announcements</Link>
        <Link to="/rules">Rules</Link>
        <Link to="/admin">
          Admin
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
