// import { useNavigate } from "react-router-dom";
// import api from "../utils/api";
// import "./CourseListingCard.css";


// export default function CourseListingCard({ data, showActions = true }) {
//   const navigate = useNavigate();

//   const handleCourseClick = () => {
//     navigate(`/course/${data._id}`);
//   };

//   const handleInstituteClick = async () => {
//     try {
//       // Fetch all institutes
//       const response = await api.get('/institutes');
//       const institutes = response.data;

//       // Find institute by name
//       const institute = institutes.find(inst => inst.name === data.instituteName);

//       if (institute && institute._id) {
//         navigate(`/institute/${institute._id}`);
//       } else {
//         console.error('Institute not found:', data.instituteName);
//         alert('Institute details not available');
//       }
//     } catch (error) {
//       console.error('Error finding institute:', error);
//       alert('Error loading institute details');
//     }
//   };

//   // Function to render star rating
//   const renderStars = (rating) => {
//     const stars = [];
//     const fullStars = Math.floor(rating);
//     const hasHalfStar = rating % 1 >= 0.5;

//     // Add full stars
//     for (let i = 0; i < fullStars; i++) {
//       stars.push(<span key={`full-${i}`} style={{ color: '#fbbf24', fontSize: '14px' }}>★</span>);
//     }

//     // Add half star if needed
//     if (hasHalfStar && fullStars < 5) {
//       stars.push(<span key="half" style={{ color: '#fbbf24', fontSize: '14px' }}>★</span>);
//     }

//     // Add empty stars
//     const emptyStars = 5 - Math.ceil(rating);
//     for (let i = 0; i < emptyStars; i++) {
//       stars.push(<span key={`empty-${i}`} style={{ color: '#d1d5db', fontSize: '14px' }}>★</span>);
//     }

//     return stars;
//   };

//   // Check if user is logged in
//   const isLoggedIn = () => {
//     return !!localStorage.getItem('token');
//   };

//   // Handle Apply button click
//   const handleApply = async () => {
//     if (!isLoggedIn()) {
//       alert('Please login to apply for this course');
//       navigate('/login', { state: { from: window.location.pathname } });
//       return;
//     }

//     try {
//       // Check if user has already applied to this institute
//       const checkResponse = await api.get(`/applications/check/${encodeURIComponent(data.instituteName)}`);

//       if (checkResponse.data.hasApplied) {
//         alert(`You have already applied for a course at ${data.instituteName}.\\nYou can only apply to one course per institute.`);
//         return;
//       }

//       // Submit application
//       const applyResponse = await api.post('/applications/apply', {
//         courseId: data._id
//       });

//       alert(`Application submitted for ${data.courseName}!\\nOur team will contact you shortly.`);
//     } catch (error) {
//       console.error('Error applying for course:', error);
//       if (error.response?.data?.error) {
//         alert(error.response.data.error);
//       } else {
//         alert('Failed to submit application. Please try again.');
//       }
//     }
//   };

//   // Handle Contact button click
//   const handleContact = () => {
//     if (!isLoggedIn()) {
//       alert('Please login to contact the institute');
//       navigate('/login', { state: { from: window.location.pathname } });
//     } else {
//       // Navigate to contact page
//       navigate(`/contact/${data._id}`);
//     }
//   };

//   // Handle domain tag click
//   const handleDomainClick = (domain) => {
//     navigate(`/search-results?domain=${encodeURIComponent(domain)}`);
//   };

//   return (
//     <div className="listing-card">

//       <div className="logo-box">
//         <img src={data.instituteLogo} alt="logo" />
//       </div>

//       <div className="course-details">
//         <p>
//           <strong>Course:</strong>
//           <span
//             onClick={handleCourseClick}
//             style={{ marginLeft: '6px' }}
//           >
//             {data.courseName}
//           </span>
//         </p>
//         <p>
//           <strong>Institute:</strong>
//           <span
//             onClick={handleInstituteClick}
//             style={{ marginLeft: '6px' }}
//           >
//             {data.instituteName}
//           </span>
//           <span style={{ color: '#64748b', marginLeft: '6px' }}>• {data.location.split(',')[0]}</span>
//         </p>
//         <p>
//           <strong>Duration:</strong>
//           <span style={{ marginLeft: '6px', color: '#64748b' }}>{data.duration}</span>
//         </p>
//         <p>
//           <strong>Price:</strong>
//           <span style={{ marginLeft: '6px', color: '#64748b' }}>₹{data.minPrice.toLocaleString()} - ₹{data.maxPrice.toLocaleString()}</span>
//         </p>
//         <p style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
//           <strong>Rating:</strong>
//           <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
//             {renderStars(data.rating)}
//             <span style={{ fontWeight: '600', color: '#1e293b', fontSize: '12.5px' }}>{data.rating.toFixed(1)}/5</span>
//           </span>
//         </p>
//         <p>
//           <span
//             onClick={() => navigate('/domains', { state: { domains: data.domains } })}
//             style={{ fontSize: '11.5px', opacity: 0.8 }}
//           >
//             View other domains →
//           </span>
//         </p>
//       </div>

//       {showActions && (
//         <div className="actions">
//           <button className="apply-btn" onClick={handleApply}>Apply</button>
//           <button className="contact-btn" onClick={handleContact}>Contact</button>
//         </div>
//       )}

//     </div>
//   );
// }


// import { useNavigate } from "react-router-dom";
// import "./CourseListingCard.css";

// export default function CourseListingCard({ data, showActions = true }) {
//   const navigate = useNavigate();

//   return (
//     <div className="course-card">
//       {/* LOGO */}
//       <div className="course-left">
//         <img src={data.instituteLogo} alt={data.instituteName} />
//       </div>

//       {/* LEFT DETAILS */}
//       <div className="course-left-details">
//        <div>
//   <strong>Course :</strong>{" "}
//   <span
//     className="course-name"
//     onClick={() => navigate(`/course/${data._id}`)}
//   >
//     {data.courseName}
//   </span>
// </div>

// <div>
//   <strong>Institute :</strong>{" "}
//   <span
//     className="institute-name"
//     onClick={() => navigate(`/institute/${data.instituteId}`)}
//   >
//     {data.instituteName}
//   </span>
// </div>

//           <strong>Duration:</strong> {data.duration}
//         </p>
//       </div>

//       {/* RIGHT DETAILS */}
//       <div className="course-right-details">
//         <p>
//           <strong>Price:</strong> ₹{data.minPrice} – ₹{data.maxPrice}
//         </p>

//         <div className="rating">
//           <strong>Rating:</strong> ⭐ {data.rating}/5
//         </div>

//         <span
//           className="view-other-domains"
//           onClick={() =>
//             navigate(`/search?domain=${data.domain}`)
//           }
//         >
//           View other domains →
//         </span>
//       </div>

//       {/* ACTIONS */}
//       {showActions && (
//         <div className="course-actions">
//           <button
//             className="btn-apply"
//             onClick={() => navigate(`/apply/${data._id}`)}
//           >
//             Apply
//           </button>

//           <button
//             className="btn-contact"
//             onClick={() => navigate(`/contact/${data._id}`)}
//           >
//             Contact
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import Dialog from "./Dialog";
import "./CourseListingCard.css";

export default function CourseListingCard({ data, showActions = true }) {
  const navigate = useNavigate();
  const [dialog, setDialog] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info"
  });

  // Check if user is logged in
  const isLoggedIn = () => {
    return !!localStorage.getItem("token");
  };

  // Handle Apply button click
  const handleApply = async () => {
    // Check if user is logged in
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
      const checkResponse = await api.get(
        `/applications/check/${encodeURIComponent(data.instituteName)}`
      );

      if (checkResponse.data.hasApplied) {
        // User has already applied
        setDialog({
          isOpen: true,
          title: "Already Applied",
          message: `The course has already been applied. You have already applied for a course at ${data.instituteName}.`,
          type: "warning"
        });
        return;
      }

      // User hasn't applied, submit the application
      await api.post("/applications/apply", {
        courseId: data._id
      });

      // Show success message
      setDialog({
        isOpen: true,
        title: "Thank You!",
        message: "Your request has been submitted successfully. Institute will reach you shortly.",
        type: "success"
      });
    } catch (error) {
      console.error("Error applying for course:", error);

      // Handle specific error messages from backend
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

  // Handle Contact button click
  const handleContact = () => {
    if (!isLoggedIn()) {
      setDialog({
        isOpen: true,
        title: "Login Required",
        message: "Please login to contact the institute.",
        type: "warning"
      });
      setTimeout(() => {
        const currentUrl = window.location.pathname + window.location.search;
        navigate(`/login?redirect=${encodeURIComponent(currentUrl)}`);
      }, 2000);
    } else {
      navigate(`/contact/${data._id}`);
    }
  };

  const closeDialog = () => {
    setDialog({ ...dialog, isOpen: false });
  };

  return (
    <>
      <div className="course-card">
        {/* LOGO */}
        <div className="course-left">
          <img src={data.instituteLogo} alt={data.instituteName} />
        </div>

        {/* LEFT DETAILS */}
        <div className="course-left-details">
          <p>
            <span
              className="course-name"
              onClick={() => navigate(`/course/${data._id}`)}
              style={{ fontWeight: 'bold', fontSize: '16px' }}
            >
              {data.courseName}
            </span>
          </p>

          <p>
            <span
              className="institute-name"
              onClick={() => navigate(`/institute/${data.instituteId}`)}
              style={{ fontWeight: 'bold', fontSize: '15px' }}
            >
              {data.instituteName}
            </span>
          </p>

          <p>
            <strong>Duration :</strong> <span style={{ color: '#64748b' }}>{data.duration}</span>
          </p>
        </div>

        {/* RIGHT DETAILS */}
        <div className="course-right-details">
          <p>
            <strong>Price :</strong> ₹{data.minPrice} – ₹{data.maxPrice}
          </p>

          <p className="rating">
            <strong>Rating :</strong>{" "}
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              {(() => {
                const rating = data.rating;
                const fullStars = Math.floor(rating);
                const hasHalfStar = rating % 1 >= 0.5;
                const stars = [];

                // Add full stars
                for (let i = 0; i < fullStars; i++) {
                  stars.push(<span key={`full-${i}`} style={{ color: '#fbbf24', fontSize: '16px' }}>★</span>);
                }

                // Add half star if needed
                if (hasHalfStar && fullStars < 5) {
                  stars.push(<span key="half" style={{ color: '#fbbf24', fontSize: '16px' }}>★</span>);
                }

                // Add empty stars
                const emptyStars = 5 - Math.ceil(rating);
                for (let i = 0; i < emptyStars; i++) {
                  stars.push(<span key={`empty-${i}`} style={{ color: '#d1d5db', fontSize: '16px' }}>★</span>);
                }

                return (
                  <>
                    {stars}
                    <span style={{ marginLeft: '4px', fontWeight: '600', color: '#1e293b' }}>
                      {rating.toFixed(1)}/5
                    </span>
                  </>
                );
              })()}
            </span>
          </p>

          <span
            className="view-other-domains"
            onClick={() => navigate(`/domains/${data.instituteId}`)}
          >
            View other domains →
          </span>
        </div>

        {/* ACTIONS */}
        {showActions && (
          <div className="course-actions">
            <button className="btn-apply" onClick={handleApply}>
              Apply
            </button>

            <button className="btn-contact" onClick={handleContact}>
              Contact
            </button>
          </div>
        )}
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
