import React, { useContext, useEffect, useState } from "react";
import { KurzusContext } from "../contexts/CoursesContext";
import { useNavigate } from "react-router-dom";

export default function CoursesPage() {
  const { szurtLista, betoltes, kurzusokLekerese, szures } = useContext(KurzusContext);
  const [kereses, setKereses] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    kurzusokLekerese();
  }, []);

  useEffect(() => {
    szures("all", kereses);
  }, [kereses]);

  if (betoltes) return <div>Kurzusok betöltése...</div>;

  return (
    <div className="p-3">
      <h1>Kurzusok</h1>
      <input 
        type="text" 
        placeholder="Keresés..." 
        value={kereses} 
        onChange={(e) => setKereses(e.target.value)}
        className="keret padding"
      />
      <div className="courses-grid">
        {szurtLista.map((kurzus) => (
          <div key={kurzus.id} className="keret padding">
            <h3>{kurzus.title}</h3>
            <p>{kurzus.difficulty}</p>
            <button onClick={() => navigate(`/courses/${kurzus.id}`)}>
              Részletek megtekintése
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}