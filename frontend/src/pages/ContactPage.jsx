import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../utils/api";
import "./ContactPage.css";

function ContactPage() {
  const { id } = useParams(); // This is the course ID
  const navigate = useNavigate();
  const [institute, setInstitute] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInstituteDetails = async () => {
      try {
        setLoading(true);

        console.log("🔍 Fetching course with ID:", id);

        // First, fetch the course to get the institute ID
        const courseResponse = await api.get(`/courses/${id}`);
        const course = courseResponse.data;

        console.log("✅ Course data:", course);
        console.log("🏢 Institute ID from course:", course.instituteId);

        // Then, fetch the institute details using the institute ID
        const instituteResponse = await api.get(`/institutes/${course.instituteId}`);

        console.log("✅ Institute data:", instituteResponse.data);

        setInstitute(instituteResponse.data);
        setLoading(false);
      } catch (err) {
        console.error("❌ Error fetching institute details:", err);
        console.error("❌ Error response:", err.response?.data);
        console.error("❌ Error status:", err.response?.status);
        setError("Failed to load institute contact details");
        setLoading(false);
      }
    };

    fetchInstituteDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="contact-page">
        <div className="loading-message">Loading contact details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="contact-page">
        <div className="error-message">{error}</div>
        <button className="back-btn" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  if (!institute) {
    return (
      <div className="contact-page">
        <div className="error-message">Institute not found</div>
        <button className="back-btn" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-header">
          <h1>Institute Contact Details</h1>
          <button className="back-btn" onClick={() => navigate(-1)}>
            ← Back
          </button>
        </div>

        <div className="contact-card">
          <div className="institute-logo">
            {institute.logo && <img src={institute.logo} alt={institute.name} />}
          </div>

          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-icon">🏢</div>
              <div className="contact-info">
                <label>Institute Name</label>
                <p>{institute.name}</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div className="contact-info">
                <label>Location</label>
                <p>{institute.location}</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div className="contact-info">
                <label>Contact Number</label>
                <p>{institute.contactDetails?.phone || "Not available"}</p>
              </div>
            </div>

            {institute.contactDetails?.email && (
              <div className="contact-item">
                <div className="contact-icon">✉️</div>
                <div className="contact-info">
                  <label>Email</label>
                  <p>{institute.contactDetails.email}</p>
                </div>
              </div>
            )}

            {institute.contactDetails?.website && (
              <div className="contact-item">
                <div className="contact-icon">🌐</div>
                <div className="contact-info">
                  <label>Website</label>
                  <p>
                    <a
                      href={institute.contactDetails.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {institute.contactDetails.website}
                    </a>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
