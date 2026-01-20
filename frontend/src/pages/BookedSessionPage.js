import React, { useContext, useEffect } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { usePolling } from "../hooks/usePolling"; // Saját hook importálása
import BookedSession from "../components/BookedSession"; // Komponens a megjelenítéshez

export default function BookedSessionPage() {
  const navigate = useNavigate();
  
  // A leírás szerint a felhasználó (user) adataiból dolgozunk
  const { loadUser, felhasznalo, betoltes } = useContext(AuthContext);

  // Az oldal betöltésekor lekérjük a legfrissebb adatokat
  useEffect(() => {
    loadUser();
  }, []);

  // Polling: 30 másodpercenként frissítjük a felhasználó adatait (pl. pending -> confirmed állapot)
  usePolling(() => {
    loadUser();
    console.log("Adatok automatikus frissítése...");
  }, 30000); 

  // Betöltési fázis vagy ha nincs adat
  if (betoltes || !felhasznalo?.sessions || felhasznalo.sessions.length === 0) {
    return (
      <div className="p-3">
        <button className="keret padding" onClick={() => navigate(-1)}>
          Vissza a mentorokhoz
        </button>
        <div className="mt-3">Betöltés folyamatban, vagy nincs felvett mentor...</div>
      </div>
    );
  }

  return (
    <div className="p-3">
      {/* Vissza gomb a navigációhoz */}
      <button className="keret padding" onClick={() => navigate(-1)}>
        Vissza a mentorokhoz
      </button>

      <h1 className="mt-3">Lefoglalt időpontjaim</h1>

      <div className="idopont-lista">
        {/* Végigmegyünk a felhasználó saját foglalt alkalmain */}
        {felhasznalo.sessions.map((alkalom, index) => (
          <BookedSession 
            key={index} 
            session={alkalom} 
            mentor={{}} // Itt a leírás szerint a session objektum tartalmazza a szükséges infókat
          />
        ))}
      </div>
    </div>
  );
}