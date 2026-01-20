import React, { useContext, useEffect } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { KurzusContext } from "../contexts/CoursesContext";
import { useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const { felhasznalo, betoltes: authBetoltes, loadUser } = useContext(AuthContext);
  const { kurzusLista, kurzusokLekerese, betoltes: kurzusBetoltes } = useContext(KurzusContext);
  const navigate = useNavigate();

  useEffect(() => {
    kurzusokLekerese();
    loadUser(); // Frissítjük a felhasználói adatokat (kreditek, beiratkozások)
  }, []);

  if (authBetoltes || kurzusBetoltes) return <div className="p-3">Adatok betöltése...</div>;

  // --- LOGIKA A STATISZTIKÁKHOZ (image_ac4769.png alapján) ---
  
  // 1. Beiratkozott kurzusok száma
  const beiratkozottSzam = felhasznalo?.enrolledCourses?.length || 0;

  // 2. Befejezett fejezetek összesen
  // Feltételezve, hogy a felhasznalo objektumban tárolod a kész fejezeteket
  const befejezettFejezetekSzama = felhasznalo?.completedChapters?.length || 0;

  // 3. Összes szerzett kredit
  const osszesKredit = felhasznalo?.totalCreditsEarned || 0;

  return (
    <div className="p-3">
      <h1>WELCOME BACK, {felhasznalo?.name?.toUpperCase() || "USER"}!</h1>
      <p>CURRENT BALANCE: {felhasznalo?.creditBalance || 0} CREDITS</p>

      {/* FELSŐ METRIKÁK (A három fehér box) */}
      <div className="d-flex justify-content-between gap-3 mb-4">
        <div className="keret padding text-center flex-grow-1">
          <h2 className="display-4">{beiratkozottSzam}</h2>
          <p className="text-muted">ENROLLED COURSES</p>
        </div>
        <div className="keret padding text-center flex-grow-1">
          <h2 className="display-4">{befejezettFejezetekSzama}</h2>
          <p className="text-muted">COMPLETED CHAPTERS</p>
        </div>
        <div className="keret padding text-center flex-grow-1">
          <h2 className="display-4">{osszesKredit}</h2>
          <p className="text-muted">TOTAL CREDITS EARNED</p>
        </div>
      </div>

      {/* ALSÓ GRAFIKONOK HELYE */}
      <div className="row">
        {/* Bal oldal: Kredit haladás */}
        <div className="col-md-7">
          <div className="keret padding" style={{ minHeight: "300px" }}>
            <h3>CREDIT PROGRESS (LAST 30 DAYS)</h3>
            <div className="placeholder-grafikon">
              {/* Ide jönne a Line Chart, de a kép stílusában egy vázlat is megteszi */}
              <p className="text-muted">[ Credit Growth Chart Placeholder ]</p>
            </div>
          </div>
        </div>

        {/* Jobb oldal: Kurzus befejezettség (Kördiagram) */}
        <div className="col-md-5">
          <div className="keret padding" style={{ minHeight: "300px" }}>
            <h3>COURSE COMPLETION STATUS</h3>
            <div className="placeholder-kor-diagram">
              {/* Ide jönne a Pie/Doughnut Chart */}
              <div className="kor-ikon"></div>
              <p className="text-muted">Completed vs Remaining Chapters</p>
            </div>
          </div>
        </div>
      </div>

      {/* GYORS GOMBOK */}
      <div className="d-flex gap-3 mt-4">
        <button className="flex-grow-1 py-3" onClick={() => navigate("/courses")}>
          BROWSE COURSES
        </button>
        <button className="flex-grow-1 py-3" onClick={() => navigate("/mentors")}>
          BOOK MENTOR SESSION
        </button>
      </div>
    </div>
  );
}