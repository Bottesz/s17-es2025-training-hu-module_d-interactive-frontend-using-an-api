import React from "react";

export default function Mentor({ mentor }) {
  return (
    <div style={{ 
      border: "1px solid #ddd", 
      padding: "15px", 
      margin: "10px 0", 
      borderRadius: "8px",
      backgroundColor: "#f9f9f9" 
    }}>
      <h3>{mentor.name || "Névtelen mentor"}</h3>
      <p><strong>Szakterület:</strong> {mentor.specialization || "Nincs megadva"}</p>
      <p><strong>Ár:</strong> {mentor.price || 0} kredit</p>
      <button style={{ 
        backgroundColor: "#007bff", 
        color: "white", 
        border: "none", 
        padding: "8px 15px", 
        borderRadius: "4px",
        cursor: "pointer"
      }}>
        Kapcsolatfelvétel
      </button>
    </div>
  );
}