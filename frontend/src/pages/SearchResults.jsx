// import { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import api from "../utils/api";
// import CourseListingCard from "../components/CourseListingCard";
// import "./SearchResults.css";

// export default function SearchResults() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const params = new URLSearchParams(location.search);



//   const place = params.get("place");
//   const course = params.get("course");
//   const domain = params.get("domain");

//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api
//       .get("/courses/search", {
//         params: { place, course, domain },
//       })
//       .then((res) => {
//         setCourses(res.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setLoading(false);
//       });
//   }, [place, course, domain]);

//   // Skeleton loading component
//   const SkeletonCard = () => (
//     <div className="skeleton-card">
//       <div className="skeleton-logo"></div>
//       <div className="skeleton-line"></div>
//       <div className="skeleton-line medium"></div>
//       <div className="skeleton-line short"></div>
//       <div className="skeleton-line medium"></div>
//       <div className="skeleton-line short"></div>
//     </div>
//   );

//   if (loading) {
//     return (
//       <div className="search-results-container">
//         <h2 className="page-title">Searching Courses...</h2>
//         <div className="courses-list">
//           <SkeletonCard />
//           <SkeletonCard />
//           <SkeletonCard />
//           <SkeletonCard />
//         </div>
//       </div>
//     );
//   }

//   // Dynamic title
//   const pageTitle = domain
//     ? `Courses in ${domain}`
//     : place && course
//     ? `${course} Courses in ${place}`
//     : course
//     ? `${course} Courses`
//     : place
//     ? `Courses in ${place}`
//     : "Available Courses";

//   // Navigate to other domains
//   const handleOtherDomains = () => {
//     const searchParams = new URLSearchParams();
//     if (place) searchParams.set("place", place);
//     if (course) searchParams.set("course", course);

//     navigate(`/search?${searchParams.toString()}`);
//   };

//   return (
//     <div className="search-results-container">
//       <h2 className="page-title">{pageTitle}</h2>

//       {courses.length > 0 && (
//         <p className="results-count">
//           {courses.length} {courses.length === 1 ? "course" : "courses"} found
//         </p>
//       )}

//       {/* OTHER DOMAIN OPTION */}
//       {domain && (
//         <div className="other-domain-wrapper">
//           <button
//             className="other-domain-btn"
//             onClick={handleOtherDomains}
//           >
//             Explore Courses in Other Domains
//           </button>
//         </div>
//       )}

//       {courses.length === 0 && (
//         <div className="no-courses">
//           <div className="no-courses-icon">🔍</div>
//           <div className="no-courses-title">No Courses Found</div>
//           <p className="no-courses-message">
//             We couldn't find any courses matching your search criteria.
//             <br />
//             Try adjusting your filters or search terms.
//           </p>
//         </div>
//       )}

//       <div className="courses-list">
//         {courses.map((course) => (
//           <CourseListingCard
//             key={course._id}
//             data={course}
//             showActions={!domain}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }


// import { useNavigate } from "react-router-dom";
// import "./SearchResults.css";

// function SearchResults({ courses = [] }) {
//   const navigate = useNavigate();

//   if (!courses.length) {
//     return (
//       <div className="no-courses">
//         <h2 className="no-courses-title">No courses found</h2>
//       </div>
//     );
//   }

//   return (
//     <div className="search-results-container">
//       <h2 className="page-title">Available Courses</h2>
//       <p className="results-count">{courses.length} courses found</p>

//       <div className="courses-list">
//         {courses.map((c) => (
//           <div className="course-card" key={c._id}>
            
//             {/* LOGO */}
//             <div className="course-left">
//               <img
//                 src={c.instituteLogo}
//                 alt={c.instituteName}
//               />
//             </div>

//             {/* LEFT DETAILS */}
//             <div className="course-left-details">
//               <div>
//                 <strong>Course :</strong>{" "}
//                 <a onClick={() => navigate(`/course/${c._id}`)}>
//                   {c.courseName}
//                 </a>
//               </div>

//               <div>
//                 <strong>Institute :</strong>{" "}
//                 <a onClick={() => navigate(`/institute/${c.instituteId}`)}>
//                   {c.instituteName}
//                 </a>
//               </div>

//               <div>
//                 <strong>Duration :</strong> {c.duration}
//               </div>
//             </div>

//             {/* RIGHT DETAILS */}
//             <div className="course-right-details">
//               <div>
//                 <strong>Price :</strong> ₹{c.minPrice} – ₹{c.maxPrice}
//               </div>

//               <div>
//                 <strong>Rating :</strong> ⭐ {c.rating}
//               </div>

//               <div
//                 className="view-other-domains"
//                 onClick={() => navigate(`/institute/${c.instituteId}`)}
//               >
//                 View other domains
//               </div>
//             </div>

//             {/* ACTION BUTTONS */}
//             <div className="course-actions">
//               <button
//                 className="btn-apply"
//                 onClick={() => navigate(`/apply/${c._id}`)}
//               >
//                 Apply
//               </button>

//               <button
//                 className="btn-contact"
//                 onClick={() => navigate(`/contact/${c.instituteId}`)}
//               >
//                 Contact
//               </button>
//             </div>

//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../utils/api";
import CourseListingCard from "../components/CourseListingCard";
import "./SearchResults.css";

export default function SearchResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);

  const place = params.get("place");
  const course = params.get("course");
  const domain = params.get("domain");

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/courses/search", {
        params: { place, course, domain },
      })
      .then((res) => {
        setCourses(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [place, course, domain]);

  if (loading) {
    return (
      <div className="search-results-container">
        <h2 className="page-title">Searching Courses...</h2>
      </div>
    );
  }

  return (
    <div className="search-results-container">
      <h2 className="page-title">Available Courses</h2>

      <p className="results-count">
        {courses.length} courses found
      </p>

      {domain && (
        <div className="other-domain-wrapper">
          <button
            className="other-domain-btn"
            onClick={() => navigate(`/search?place=${place || ""}`)}
          >
            Explore Courses in Other Domains
          </button>
        </div>
      )}

      <div className="courses-list">
        {courses.map((course) => (
          <CourseListingCard
            key={course._id}
            data={course}
            showActions={!domain}
          />
        ))}
      </div>
    </div>
  );
}
