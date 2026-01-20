import React, { createContext, useState, useEffect } from "react";
import myAxios, { getAuthHeaders } from "../api";


export const AuthContext = createContext();


export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [felhasznalo, setFelhasznalo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState(null);

  
  function hibakezeles(error) {
    if (error.response) {
      const status = error.response.status;
      if (status === 400) {
        setServerError("A megadott adatok nem szerepelnek az adatbázisban");
      } else if (status === 401) {
        setServerError("A hitelesítési token érvénytelen vagy lejárt. Menj a login oldalra!");
        window.location.href = "/login";
      } else if (status === 403) {
        setServerError("Nincs jogosultsága a kért művelethez!");
      } else if (status === 404) {
        setServerError("A kért erőforrás nem található!");
      } else if (status === 422) {
        setServerError("Validációs hiba");
      } else if (status === 500) {
        setServerError("Szerver hiba történt.");
      } else {
        setServerError("Ismeretlen hiba történt.");
      }
    } else {
      setServerError("Nem sikerült elérni a szervert.");
    }
  }

 
  function loadUser() {
    const savedToken = localStorage.getItem("token");

    if (!savedToken) {
      setLoading(false);
      setFelhasznalo(null);
      return;
    }

    setToken(savedToken);
    setLoading(true);
    
    myAxios
      .get("/users/me", { headers: getAuthHeaders() })
      .then((response) => {
        
        setFelhasznalo(response.data); 
      })
      .catch((error) => {
        console.log(error);
        setFelhasznalo(null);
        hibakezeles(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  
  function login(adat) {
    setLoading(true);
    setServerError(null);
    myAxios
      .post("/users/login", adat)
      .then((response) => {
        localStorage.setItem("token", response.data.token);
        setToken(response.data.token);
        setFelhasznalo(response.data.user);
        window.location.href = "/"; 
      })
      .catch((error) => {
        console.log(error);
        hibakezeles(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  
  function logout() {
    setFelhasznalo(null);
    setToken(null);
    localStorage.removeItem("token");
    window.location.reload();
  }

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        felhasznalo,
        token,
        loading,
        serverError,
        login,
        logout,
        loadUser,
        getAuthHeaders,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}