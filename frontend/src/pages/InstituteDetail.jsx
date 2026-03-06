import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/api";
import "./InstituteDetail.css";

export default function InstituteDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [institute, setInstitute] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState(null); // null means no tab selected
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        // Fetch institute details
        api
            .get(`/institutes/${id}`)
            .then((res) => {
                const instituteData = res.data;
                setInstitute(instituteData);
                setLoading(false);

                // After getting institute, fetch courses by institute name
                return api.get("/courses").then((coursesRes) => {
                    // Filter courses by institute name
                    const instituteCourses = coursesRes.data.filter(
                        (course) => course.instituteName === instituteData.name
                    );
                    setCourses(instituteCourses);
                });
            })
            .catch((err) => {
                console.error("Error fetching data:", err);
                setError("Failed to load institute details");
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className="institute-detail-container">
                <div className="loading">Loading institute details...</div>
            </div>
        );
    }

    if (error || !institute) {
        return (
            <div className="institute-detail-container">
                <div className="error-message">{error || "Institute not found"}</div>
                <button onClick={() => navigate(-1)} className="back-btn">
                    Go Back
                </button>
            </div>
        );
    }

    return (
        <div className="institute-detail-container">
            <button onClick={() => navigate(-1)} className="back-btn">
                ← Back
            </button>

            {/* Top Section - Institute Overview */}
            <div className="institute-overview">
                <div className="institute-header">
                    <img src={institute.logo} alt={institute.name} className="institute-logo-large" />
                    <div className="institute-title-section">
                        <h1 className="institute-name">{institute.name}</h1>
                        <p className="institute-location">📍 {institute.location}</p>
                    </div>
                </div>

                <div className="institute-info-grid">
                    <div className="info-card">
                        <div className="info-icon">📍</div>
                        <div className="info-content">
                            <span className="info-label">Locations Available</span>
                            <span className="info-value">{institute.locationsCount} Branches</span>
                        </div>
                    </div>

                    <div className="info-card">
                        <div className="info-icon">📅</div>
                        <div className="info-content">
                            <span className="info-label">Year Established</span>
                            <span className="info-value">{institute.yearEstablished}</span>
                        </div>
                    </div>

                    <div className="info-card">
                        <div className="info-icon">⭐</div>
                        <div className="info-content">
                            <span className="info-label">Rating & Reviews</span>
                            <span className="info-value">
                                {institute.rating} ({institute.reviewsCount} reviews)
                            </span>
                        </div>
                    </div>
                </div>

                <div className="official-partners-preview">
                    <h3>🤝 Official Partners</h3>
                    <div className="partners-tags">
                        {institute.officialPartners && institute.officialPartners.slice(0, 5).map((partner, idx) => (
                            <span key={idx} className="partner-tag">{partner}</span>
                        ))}
                    </div>
                </div>

                <div className="about-section">
                    <h3>ℹ️ About</h3>
                    <p>{institute.about}</p>
                </div>
            </div>

            {/* Bottom Navigation Bar - Fixed */}
            <div className="bottom-navbar">
                <button
                    className={`nav-tab ${activeTab === 'contact' ? 'active' : ''}`}
                    onClick={() => setActiveTab(activeTab === 'contact' ? null : 'contact')}
                >
                    📞 Contact Details
                </button>
                <button
                    className={`nav-tab ${activeTab === 'location' ? 'active' : ''}`}
                    onClick={() => setActiveTab(activeTab === 'location' ? null : 'location')}
                >
                    📍 Location
                </button>
                <button
                    className={`nav-tab ${activeTab === 'partners' ? 'active' : ''}`}
                    onClick={() => setActiveTab(activeTab === 'partners' ? null : 'partners')}
                >
                    🤝 Official Partners
                </button>
                <button
                    className={`nav-tab ${activeTab === 'courses' ? 'active' : ''}`}
                    onClick={() => setActiveTab(activeTab === 'courses' ? null : 'courses')}
                >
                    📚 Courses
                </button>
            </div>

            {/* Compact Content Box - Appears under navbar */}
            {activeTab && (
                <div className="compact-content-box">
                    <button className="close-card-btn" onClick={() => setActiveTab(null)} aria-label="Close">
                        ✕
                    </button>
                    {activeTab === 'contact' && (
                        <div className="tab-content">
                            <h3>Contact Details</h3>
                            <div className="contact-info">
                                <p><strong>📞 Phone:</strong> {institute.contactDetails?.phone || 'N/A'}</p>
                                <p><strong>✉️ Email:</strong> {institute.contactDetails?.email || 'N/A'}</p>
                                <p><strong>📍 Address:</strong> {institute.contactDetails?.address || 'N/A'}</p>
                                <p><strong>🌐 Website:</strong> {institute.contactDetails?.website || 'N/A'}</p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'location' && (
                        <div className="tab-content">
                            <h3>All Locations</h3>
                            <div className="locations-list">
                                {institute.locations && institute.locations.map((loc, idx) => (
                                    <div key={idx} className="location-item">
                                        <h4>📍 {loc.city}</h4>
                                        <p>{loc.address}</p>
                                        {loc.mapLink && (
                                            <a href={loc.mapLink} target="_blank" rel="noopener noreferrer" className="map-link">
                                                View on Map →
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'partners' && (
                        <div className="tab-content">
                            <h3>Official Partners</h3>
                            <div className="partners-grid">
                                {institute.officialPartners && institute.officialPartners.map((partner, idx) => (
                                    <div key={idx} className="partner-card">
                                        <span className="partner-name">{partner}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'courses' && (
                        <div className="tab-content">
                            <h3>Courses Offered</h3>
                            <div className="courses-list">
                                {courses.length > 0 ? (
                                    courses.map((course) => (
                                        <div key={course._id} className="course-item">
                                            <h4>{course.courseName}</h4>
                                            <p>Duration: {course.duration} | Price: ₹{course.minPrice.toLocaleString()} - ₹{course.maxPrice.toLocaleString()}</p>
                                            <p>Rating: ⭐ {course.rating} | Mode: {course.mode}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p>Loading courses...</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Spacer to prevent content from being hidden behind fixed navbar */}
            <div className="bottom-spacer"></div>
        </div>
    );
}
