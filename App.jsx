import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import ViewReport from "./pages/ViewReport";
import AddVitals from "./pages/AddVitals";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/report/:id" element={<ViewReport />} />
          <Route path="/vitals" element={<AddVitals />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
