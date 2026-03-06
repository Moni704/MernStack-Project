import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/api";
import "./DomainsPage.css";

export default function DomainsPage() {
    const { instituteId } = useParams();
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [instituteName, setInstituteName] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                // Fetch all courses
                const coursesResponse = await api.get("/courses");

                // Filter courses by institute ID
                const instituteCourses = coursesResponse.data.filter(
                    course => course.instituteId === instituteId
                );

                setCourses(instituteCourses);

                // Set institute name from the first course
                if (instituteCourses.length > 0) {
                    setInstituteName(instituteCourses[0].instituteName);
                }
            } catch (error) {
                console.error("Error fetching courses:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, [instituteId]);

    if (loading) {
        return (
            <div className="domains-page-container">
                <div className="loading">Loading courses...</div>
            </div>
        );
    }

    return (
        <div className="domains-page-container">
            <button onClick={() => navigate(-1)} className="back-btn">
                ← Back
            </button>

            <h2 className="page-title">
                {instituteName ? `Courses at ${instituteName}` : "Other Courses"}
            </h2>

            {courses.length === 0 ? (
                <p className="no-domains">No courses available</p>
            ) : (
                <div className="domains-list">
                    {courses.map((course) => (
                        <div
                            key={course._id}
                            className="domain-item"
                            onClick={() => navigate(`/course/${course._id}`)}
                        >
                            <h3>{course.courseName}</h3>
                            <p>Duration: {course.duration} | Price: ₹{course.minPrice.toLocaleString()} - ₹{course.maxPrice.toLocaleString()}</p>
                            <p>Rating: ⭐ {course.rating}/5 | Mode: {course.mode}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
