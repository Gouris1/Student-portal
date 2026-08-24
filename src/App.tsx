import { Navigate, Routes, Route } from "react-router-dom";

import Login from "./pages/form/login";
import Signup from "./pages/form/signup";
import MainLayout from "./components/ui/mainlayout";
import { Dashboard } from "./pages/dashboard";
import { Courses } from "./pages/courses";
import { Assignments } from "./pages/assignments";
import { Attendance } from "./pages/attendance";
import { Results } from "./pages/results";
import { SettingsPage } from "./pages/settings";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup/>} />
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/results" element={<Results />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}

export default App;
