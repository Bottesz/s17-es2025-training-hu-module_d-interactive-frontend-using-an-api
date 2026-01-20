import React, { createContext, useState, useContext } from "react";
import myAxios, { getAuthHeaders } from "../api";
import { AuthContext } from "./AuthContext";

export const MentorContext = createContext();

export const MentorProvider = ({ children }) => {
  const [mentorLista, setMentorLista] = useState([]);
  const [betoltes, setBetoltes] = useState(false);
  const { getAuthHeaders } = useContext(AuthContext);

  const mentorokLekerese = async () => {
    setBetoltes(true);
    try {
      const valasz = await myAxios.get("/mentors/sessions", { headers: getAuthHeaders() });
      setMentorLista(valasz.data);
    } catch (hiba) {
      console.error("Hiba a mentoroknál:", hiba);
    } finally {
      setBetoltes(false);
    }
  };

  const idopontFoglalas = (mentorId) => {
    setBetoltes(true);
    return myAxios.post(`/mentors/sessions/${mentorId}/book`, {}, { headers: getAuthHeaders() })
      .finally(() => setBetoltes(false));
  };

  return (
    <MentorContext.Provider value={{ mentorLista, betoltes, mentorokLekerese, idopontFoglalas }}>
      {children}
    </MentorContext.Provider>
  );
};