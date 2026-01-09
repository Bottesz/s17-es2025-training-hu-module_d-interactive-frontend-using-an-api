import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import "../login.css"; 

export default function RegistrationPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name) {
      newErrors.name = "A név kitöltése kötelező";
    }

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
    return Object.keys(newErrors).length === 0; 
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    if (validateForm()) {
      try {
        await register(formData.name, formData.email, formData.password);
        navigate("/login");
      } catch (err) {
        setErrors({ server: "Sikertelen regisztráció!" });
      }
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Regisztráció</h2>
        
        <div className="form-group">
          <label>Név:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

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

        <button type="submit">Regisztráció</button>
        
        <div className="nav-link-container">
          <p>Van már fiókod? <NavLink to="/login">Jelentkezz be!</NavLink></p>
        </div>
      </form>
    </div>
  );
}