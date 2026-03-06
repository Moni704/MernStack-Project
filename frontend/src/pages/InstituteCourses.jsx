import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/api";

function InstituteCourses() {
  const { id } = useParams();
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api
      .get(`/courses?instituteId=${id}`)
      .then((res) => setCourses(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Courses from this Institute</h2>

      {courses.map((c) => (
        <div className="course-card" key={c._id}>
          <h3>{c.courseName}</h3>
          <p><b>Duration:</b> {c.duration}</p>
          <p><b>Price:</b> ₹{c.minPrice} – ₹{c.maxPrice}</p>
          <p><b>Mode:</b> {c.mode}</p>
        </div>
      ))}
    </div>
  );
}

export default InstituteCourses;
