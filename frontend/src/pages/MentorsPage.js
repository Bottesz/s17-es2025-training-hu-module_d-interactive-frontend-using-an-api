import React, { useEffect, useContext } from "react";
import { MentorContext } from "../contexts/MentorContext";
import { AuthContext } from "../contexts/AuthContext";
import Mentor from "../components/Mentor";

export default function MentorsPage() {
 const { mentorLista, betoltes, mentorokLekerese } = useContext(MentorContext);
  
  const { felhasznalo } = useContext(AuthContext);

  useEffect(() => {
    mentorokLekerese();
  }, []);

  if (betoltes) {
    return (
      <div className="placeholder">
        <h2>Betöltés folyamatban...</h2>
      </div>
    );
  }

  return (
    <div className="mentors-container">
      <div className="page-header">
        <h1>Mentors</h1>
        
        <p className="balance">
          Current Balance: <strong>{felhasznalo?.creditBalance || 0} credits</strong>
        </p>
      </div>

      <div className="mentor-list">
        {mentorLista.length > 0 ? (
          mentorLista.map((mentor) => (
            <Mentor key={mentor.id} mentor={mentor} />
          ))
        ) : (
          <p>Jelenleg nincsenek elérhető mentorok.</p>
        )}
      </div>
    </div>
  );
}