import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import "../login.css";

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
  const newErrors = {};
  if (!formData.email) {
    newErrors.email = "Az email cím kötelező";
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = "Érvénytelen email formátum";
  }

  if (!formData.password) {
    newErrors.password = "A jelszó kötelező";
  } else if (formData.password.length < 6) {
    newErrors.password = "A jelszónak legalább 6 karakter hosszúnak kell lennie";
  }

  setErrors(newErrors);
  return newErrors; 
};

const handleSubmit = async (e) => {
  e.preventDefault();
  const validationErrors = validateForm();

  if (Object.keys(validationErrors).length === 0) {
    try {
      
      await login({ email: formData.email, password: formData.password });
     
    } catch (err) {
     
      setErrors({ server: "Hibás hitelesítés!" });
    }
  }
};

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Bejelentkezés</h2>
        
        <div className="form-group">
          <label>Email:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Jelszó:</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} />
          {errors.password && <span className="error-text">{errors.password}</span>}
        </div>

        <button type="submit">Belépés</button>

        <div className="nav-link-container">
          <p>Még nincs fiókod? <NavLink to="/register">Regisztrálj!</NavLink></p>
        </div>
      </form>
    </div>
  );
}