import { useParams } from "react-router-dom";

const instituteCourses = {
  1: [
    "Java Full Stack",
    "Python Full Stack",
    "MERN Stack",
    "Data Science",
  ],
  2: [
    "UI / UX",
    "Digital Marketing",
    "Graphic Design",
  ],
};

function InstituteDomains() {
  const { id } = useParams();
  const courses = instituteCourses[id] || [];

  return (
    <div className="domains-page">
      <h2>Other Domain Courses</h2>

      {courses.length === 0 ? (
        <p>No courses found</p>
      ) : (
        <ul>
          {courses.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default InstituteDomains;
