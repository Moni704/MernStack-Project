import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getLocations, getCourseTypes } from "../utils/api";
import "../styles/SearchSection.css"; // optional for styling

export default function SearchSection() {
  const navigate = useNavigate();
  const [place, setPlace] = useState("");
  const [course, setCourse] = useState("");
  const [error, setError] = useState("");
  const [locations, setLocations] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch dropdown data on component mount
  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        setLoading(true);
        const [locationsRes, coursesRes] = await Promise.all([
          getLocations(),
          getCourseTypes()
        ]);
        setLocations(locationsRes.data);
        setCourses(coursesRes.data);
      } catch (error) {
        console.error("Error fetching dropdown data:", error);
        setError("Failed to load dropdown options");
      } finally {
        setLoading(false);
      }
    };

    fetchDropdownData();
  }, []);

  const handleSearch = () => {
    if (!place || !course) {
      setError("Please select both place and course.");
      return;
    }
    setError("");
    navigate(
      `/search-results?place=${encodeURIComponent(place)}&course=${encodeURIComponent(course)}`
    );
  };

  return (
    <div className="search-container">
      <select
        value={place}
        onChange={(e) => setPlace(e.target.value)}
        className="search-box"
        disabled={loading}
      >
        <option value="">Select place</option>
        {locations.map((loc) => (
          <option key={loc._id} value={loc.name}>{loc.name}</option>
        ))}
      </select>

      <select
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        className="search-box"
        disabled={loading}
      >
        <option value="">Select course</option>
        {courses.map((c) => (
          <option key={c._id} value={c.name}>{c.name}</option>
        ))}
      </select>

      <button onClick={handleSearch} className="search-btn" disabled={loading}>
        {loading ? "Loading..." : "Search"}
      </button>
    </div>
  );
}

