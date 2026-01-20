import React, { createContext, useState, useContext } from "react";
import myAxios, { getAuthHeaders } from "../api";
import { AuthContext } from "./AuthContext";

export const KurzusContext = createContext();

export function KurzusProvider({ children }) {
  const [kurzusLista, setKurzusLista] = useState([]);
  const [szurtLista, setSzurtLista] = useState([]);
  const [kivalasztottKurzus, setKivalasztottKurzus] = useState(null);
  const [betoltes, setBetoltes] = useState(false);

  const { getAuthHeaders } = useContext(AuthContext);

  // Kurzusok lekérése
  function kurzusokLekerese() {
    setBetoltes(true);
    myAxios.get("/courses", { headers: getAuthHeaders() })
      .then((valasz) => {
        const adatok = valasz.data.courses;
        setKurzusLista(adatok);
        setSzurtLista(adatok);
      })
      .catch(hiba => console.error("Hiba a kurzusoknál:", hiba))
      .finally(() => setBetoltes(false));
  }

  // Szűrés logika
  function szures(nehezseg, keresoszo) {
    const eredmeny = kurzusLista.filter((k) => {
      const nehezsegOk = nehezseg === "all" || k.difficulty === nehezseg;
      const keresoOk = keresoszo === "" || 
        k.description.toLowerCase().includes(keresoszo.toLowerCase()) ||
        k.title.toLowerCase().includes(keresoszo.toLowerCase());
      return nehezsegOk && keresoOk;
    });
    setSzurtLista(eredmeny);
  }

  // Beiratkozás
  function beiratkozas(kurzusId) {
    setBetoltes(true);
    return myAxios.post(`/courses/${kurzusId}/enroll`, { isEnrolled: true }, { headers: getAuthHeaders() })
      .finally(() => setBetoltes(false));
  }

  // Fejezet készre jelentése
  function fejezetBefejezese(kurzusId, fejezetId) {
    setBetoltes(true);
    return myAxios.post(`/courses/${kurzusId}/chapters/${fejezetId}/complete`, { completed: true }, { headers: getAuthHeaders() })
      .finally(() => setBetoltes(false));
  }

  // Egyedi kurzus lekérése ID alapján
  function kurzusLekereseIdAlapjan(id) {
    setBetoltes(true);
    myAxios.get(`/courses/${id}`, { headers: getAuthHeaders() })
      .then(valasz => setKivalasztottKurzus(valasz.data))
      .catch(hiba => console.error(hiba))
      .finally(() => setBetoltes(false));
  }

  return (
    <KurzusContext.Provider value={{ 
      kurzusLista, szurtLista, betoltes, kurzusokLekerese, szures, 
      beiratkozas, kivalasztottKurzus, kurzusLekereseIdAlapjan, fejezetBefejezese 
    }}>
      {children}
    </KurzusContext.Provider>
  );
}