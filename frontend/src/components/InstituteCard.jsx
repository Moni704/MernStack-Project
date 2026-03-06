import React, { useState } from "react";
import "../styles/InstituteCard.css";

function InstituteCard({ institute }) {
  const [showDomains, setShowDomains] = useState(false);

  return (
    <div className="course-card">

      {/* LEFT - LOGO */}
      <div className="course-left">
        <img src={institute.logo} alt={institute.instituteName} />
      </div>

      {/* CENTER - DETAILS */}
      <div className="course-middle">
        <p><strong>1) {institute.courseName}</strong></p>
        <p><strong>2)</strong> Duration: {institute.duration}</p>
        <p><strong>3)</strong> {institute.instituteName} – Location</p>
        <p><strong>4)</strong> Price: {institute.price}</p>
        <p><strong>5)</strong> Ratings: ⭐ {institute.rating}</p>
        <p><strong>6)</strong> Other domains – 
          <span 
            className="domain-link" 
            onClick={() => setShowDomains(!showDomains)}
          >
            {showDomains && institute.domains && institute.domains.length > 0
              ? institute.domains.join(", ")
              : "Click to view"}
          </span>
        </p>
      </div>

      {/* RIGHT - ACTIONS */}
      <div className="course-right">
        <button className="apply-btn">Apply</button>
        <button className="contact-btn">Contact</button>
      </div>

    </div>
  );
}

export default InstituteCard;
