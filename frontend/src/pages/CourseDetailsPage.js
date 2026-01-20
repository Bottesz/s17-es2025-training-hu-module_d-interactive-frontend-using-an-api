import React, { useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { KurzusContext } from "../contexts/CoursesContext";
import { AuthContext } from "../contexts/AuthContext";

export default function CourseDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { kivalasztottKurzus, kurzusLekereseIdAlapjan, betoltes, fejezetBefejezese } = useContext(KurzusContext);
  const { loadUser } = useContext(AuthContext);

  useEffect(() => {
    kurzusLekereseIdAlapjan(id);
  }, [id]);

  if (betoltes || !kivalasztottKurzus) return <div className="p-3">Betöltés...</div>;

  // --- ITT HELYEZD EL A SZÁMÍTÁSOKAT ---
  const osszesFejezet = kivalasztottKurzus.course.chapters.length;
  const befejezettFejezetek = kivalasztottKurzus.course.chapters.filter(ch => ch.isCompleted).length;
  const szazalek = osszesFejezet > 0 ? Math.round((befejezettFejezetek / osszesFejezet) * 100) : 0;

  const handleKeszreJelentes = (fejezetId, keszVanE) => {
    if (!keszVanE) {
      fejezetBefejezese(id, fejezetId).then(() => {
        loadUser(); 
        kurzusLekereseIdAlapjan(id); 
      });
    }
  };

  return (
    <div className="p-3">
      <button className="keret mb-3" onClick={() => navigate(-1)}>BACK TO COURSES</button>
      
      <div className="keret padding">
        <h1>{kivalasztottKurzus.course.title}</h1>
        <p>{kivalasztottKurzus.course.description}</p>

        {/* --- ITT HELYEZD EL A HALADÁSI SÁVOT --- */}
        <div className="haladas-kontener mt-3">
          <p><strong>CHAPTER PROGRESS:</strong> {befejezettFejezetek} OF {osszesFejezet} COMPLETED ({szazalek}%)</p>
          <div className="haladas-sav">
            <div className="haladas-ertek" style={{ width: `${szazalek}%` }}></div>
          </div>
        </div>
      </div>

      <h2 className="mt-4">Chapters</h2>
      {kivalasztottKurzus.course.chapters.map((fejezet, i) => (
        <div key={i} className="keret padding mb-2 d-flex justify-content-between align-items-center">
          <div>
            <h3>Chapter {i + 1}: {fejezet.title}</h3>
            <p className="kredit-szoveg">{fejezet.credits || 0} CREDITS</p>
          </div>
          <button 
            className="keret"
            style={{ 
              backgroundColor: fejezet.isCompleted ? "#d4edda" : "#f8f9fa",
              color: fejezet.isCompleted ? "#155724" : "#000"
            }}
            onClick={() => handleKeszreJelentes(fejezet.id, fejezet.isCompleted)}
            disabled={fejezet.isCompleted}
          >
            {fejezet.isCompleted ? "CHAPTER COMPLETED" : "MARK AS COMPLETED"}
          </button>
        </div>
      ))}
    </div>
  );
}