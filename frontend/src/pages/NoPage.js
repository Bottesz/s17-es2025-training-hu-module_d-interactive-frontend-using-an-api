import React from "react";
import { useNavigate } from "react-router-dom";

export default function NoPage() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>404</h1>
      <p>Sajnáljuk, a keresett oldal nem található.</p>
      <button onClick={() => navigate("/")}>Vissza a kezdőlapra</button>
    </div>
  );
}