import { Navigate, Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { Home1004 } from "./pages/Home1004";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<Home />} />
      <Route path="/home1004" element={<Home1004 />} />
    </Routes>
  );
}
