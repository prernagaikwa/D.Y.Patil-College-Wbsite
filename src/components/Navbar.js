import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="p-4 bg-blue-600 text-white flex gap-6">
      <Link to="/about">About</Link>
      <Link to="/courses">Courses</Link>
      <Link to="/events">Events</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}
