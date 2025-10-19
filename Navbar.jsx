import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between">
      <h1 className="font-bold text-xl">HealthMate</h1>
      <div className="space-x-4">
        <Link to="/">Dashboard</Link>
        <Link to="/upload">Upload Report</Link>
        <Link to="/vitals">Add Vitals</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}
