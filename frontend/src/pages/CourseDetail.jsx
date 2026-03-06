import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/api";
import Dialog from "../components/Dialog";
import "./CourseDetail.css";

export default function CourseDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [dialog, setDialog] = useState({
        isOpen: false,
        title: "",
        message: "",
        type: "info"
    });

    useEffect(() => {
        api
            .get(`/courses/${id}`)
            .then((res) => {
                setCourse(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setError("Failed to load course details");
                setLoading(false);
            });
    }, [id]);

    // Check if user is logged in
    const isLoggedIn = () => {
        return !!localStorage.getItem('token');
    };

    // Handle Apply button click
    const handleApply = async () => {
        if (!isLoggedIn()) {
            setDialog({
                isOpen: true,
                title: "Login Required",
                message: "Please login to apply for this course.",
                type: "warning"
            });
            setTimeout(() => {
                const currentUrl = window.location.pathname + window.location.search;
                navigate(`/login?redirect=${encodeURIComponent(currentUrl)}`);
            }, 2000);
            return;
        }

        try {
            // Check if user has already applied to this institute
            const checkResponse = await api.get(`/applications/check/${encodeURIComponent(course.instituteName)}`);

            if (checkResponse.data.hasApplied) {
                setDialog({
                    isOpen: true,
                    title: "Already Applied",
                    message: `The course has already been applied. You have already applied for a course at ${course.instituteName}.`,
                    type: "warning"
                });
                return;
            }

            // Submit application
            await api.post('/applications/apply', {
                courseId: course._id
            });

            setDialog({
                isOpen: true,
                title: "Thank You!",
                message: "Your request has been submitted successfully. Institute will reach you shortly.",
                type: "success"
            });
        } catch (error) {
            console.error('Error applying for course:', error);
            if (error.response?.data?.error) {
                setDialog({
                    isOpen: true,
                    title: "Application Error",
                    message: error.response.data.error,
                    type: "error"
                });
            } else {
                setDialog({
                    isOpen: true,
                    title: "Error",
                    message: "Failed to submit application. Please try again.",
                    type: "error"
                });
            }
        }
    };

    const closeDialog = () => {
        setDialog({ ...dialog, isOpen: false });
    };

    if (loading) {
        return (
            <div className="course-detail-container">
                <div className="loading">Loading course details...</div>
            </div>
        );
    }

    if (error || !course) {
        return (
            <div className="course-detail-container">
                <div className="error-message">{error || "Course not found"}</div>
                <button onClick={() => navigate(-1)} className="back-btn">
                    Go Back
                </button>
            </div>
        );
    }

    return (
        <>
            <div className="course-detail-container">
                <button onClick={() => navigate(-1)} className="back-btn">
                    ← Back to Results
                </button>

                <div className="course-detail-card">
                    {/* Header Section */}
                    <div className="course-header">
                        <div className="institute-logo">
                            <img src={course.instituteLogo} alt={course.instituteName} />
                        </div>
                        <div className="course-title-section">
                            <h1 className="course-title">{course.courseName}</h1>
                            <p className="institute-name">{course.instituteName}</p>
                            <p className="course-location">📍 {course.location}</p>
                        </div>
                    </div>

                    {/* Description */}
                    {course.description && (
                        <div className="course-description">
                            <p>{course.description}</p>
                        </div>
                    )}

                    {/* Course Info Grid */}
                    <div className="course-info-grid">
                        <div className="info-item">
                            <span className="info-label">Duration</span>
                            <span className="info-value">{course.duration}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Price Range</span>
                            <span className="info-value">
                                ₹{course.minPrice.toLocaleString()} - ₹{course.maxPrice.toLocaleString()}
                            </span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Rating</span>
                            <span className="info-value">
                                {(() => {
                                    const rating = course.rating;
                                    const fullStars = Math.floor(rating);
                                    const hasHalfStar = rating % 1 >= 0.5;
                                    const stars = [];

                                    // Add full stars
                                    for (let i = 0; i < fullStars; i++) {
                                        stars.push(<span key={`full-${i}`} style={{ color: '#fbbf24' }}>★</span>);
                                    }

                                    // Add half star if needed
                                    if (hasHalfStar && fullStars < 5) {
                                        stars.push(<span key="half" style={{ color: '#fbbf24' }}>★</span>);
                                    }

                                    // Add empty stars
                                    const emptyStars = 5 - Math.ceil(rating);
                                    for (let i = 0; i < emptyStars; i++) {
                                        stars.push(<span key={`empty-${i}`} style={{ color: '#d1d5db' }}>★</span>);
                                    }

                                    return (
                                        <>
                                            {stars} <span style={{ marginLeft: '8px', fontWeight: 'bold' }}>{rating.toFixed(1)}/5</span>
                                        </>
                                    );
                                })()}
                            </span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Mode</span>
                            <span className="info-value">{course.mode}</span>
                        </div>
                    </div>

                    {/* Students Completed */}
                    <div className="students-completed">
                        <div className="students-icon">👥</div>
                        <div className="students-text">
                            <strong>{course.studentsCompleted}</strong> students completed this course
                        </div>
                    </div>

                    {/* Syllabus Section */}
                    <div className="syllabus-section">
                        <h2 className="section-title">📚 Course Syllabus</h2>
                        <p style={{ marginBottom: '20px', color: '#6b7280' }}>
                            Download the complete course syllabus to see detailed module breakdown, topics covered, and learning outcomes.
                        </p>
                        <button
                            className="download-syllabus-btn"
                            onClick={() => {
                                const syllabusMap = {
                                    "MERN Stack": "/syllabi/mern-stack-syllabus.html",
                                    "Python Full Stack": "/syllabi/python-fullstack-syllabus.html",
                                    "Java Full Stack": "/syllabi/java-fullstack-syllabus.html",
                                    "Data Science Full Stack": "/syllabi/data-science-syllabus.html"
                                };
                                const syllabusPath = syllabusMap[course.courseName];
                                if (syllabusPath) {
                                    window.open(syllabusPath, '_blank');
                                }
                            }}
                        >
                            📄 View Complete Syllabus
                        </button>
                    </div>

                    {/* Demo Video Section */}
                    {course.demoVideo && (
                        <div className="demo-video-section">
                            <h2 className="section-title">🎥 Demo Video</h2>
                            <div className="video-container">
                                <iframe
                                    src={course.demoVideo}
                                    title="Course Demo Video"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </div>
                    )}

                    {/* Apply Button */}
                    <div className="apply-section">
                        <button className="apply-btn-large" onClick={handleApply}>
                            Apply for this Course
                        </button>
                        <p className="apply-note">
                            Click to submit your application and our team will contact you shortly
                        </p>
                    </div>
                </div>
            </div>

            {/* Dialog Component */}
            <Dialog
                isOpen={dialog.isOpen}
                onClose={closeDialog}
                title={dialog.title}
                message={dialog.message}
                type={dialog.type}
            />
        </>
    );
}

