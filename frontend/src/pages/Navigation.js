import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function Navigation() {
  const { kijelentkezes, felhasznalo, betoltes } = useContext(AuthContext);

  if (betoltes || !felhasznalo) return <nav className="keret">Betöltés...</nav>;

  return (
    <header>
      <nav className="d-flex justify-content-between align-items-center p-2 bg-white border-bottom-black">
        {/* Bal oldal: Logó */}
        <div className="keret logo-box">
          <strong style={{ fontSize: '1.2rem', textTransform: 'uppercase' }}>Skillshare Academy</strong>
        </div>

        {/* Közép: Menüpontok */}
        <div className="d-flex gap-3">
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "keret active-link" : "nav-link"}>DASHBOARD</NavLink>
          <NavLink to="/courses" className={({ isActive }) => isActive ? "keret active-link" : "nav-link"}>COURSES</NavLink>
          <NavLink to="/mentors" className={({ isActive }) => isActive ? "keret active-link" : "nav-link"}>MENTORS</NavLink>
        </div>

        {/* Jobb oldal: Felhasználói adatok */}
        <div className="d-flex align-items-center gap-3">
          <div className="kredit-box">
            {felhasznalo.creditBalance || 0} CREDITS
          </div>
          <span className="welcome-text">Welcome, {felhasznalo.name}</span>
          <button className="keret" onClick={kijelentkezes} style={{ padding: '5px 15px' }}>LOGOUT</button>
        </div>
      </nav>
    </header>
  );
}