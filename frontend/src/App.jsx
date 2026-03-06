import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ContactPage from "./pages/ContactPage";
import SearchResults from "./pages/SearchResults";
import CourseDetail from "./pages/CourseDetail";
import InstituteDetail from "./pages/InstituteDetail";
import DomainsPage from "./pages/DomainsPage";
import ProtectedRoute from "./components/ProtectedRoute";

import { AuthProvider } from "./context/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/contact/:id" element={<ContactPage />} />
          <Route path="/search-results" element={<SearchResults />} />
          <Route path="/course/:id" element={<CourseDetail />} />
          <Route path="/institute/:id" element={<InstituteDetail />} />
          <Route path="/domains/:instituteId" element={<DomainsPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
