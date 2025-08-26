import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register as registerAPI } from "../utils/network-data";
import { useLocale } from "../contexts/LocaleContext.jsx";
import useInput from "../hooks/useInput";

function RegisterPage() {
  const [name, onNameChange] = useInput("");
  const [email, onEmailChange] = useInput("");
  const [password, onPasswordChange] = useInput("");
  const [confirmPassword, onConfirmPasswordChange] = useInput("");
  const [loading, setLoading] = useState(false);
  const { text } = useLocale();
  const navigate = useNavigate();

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      alert("Password dan konfirmasi password tidak sama!");
      return;
    }

    if (password.length < 6) {
      alert("Password minimal 6 karakter!");
      return;
    }

    setLoading(true);

    const { error } = await registerAPI({ name, email, password });

    if (!error) {
      alert("Registrasi berhasil! Silakan login.");
      navigate("/login");
    }

    setLoading(false);
  };

  return (
    <div className="auth-page">
      <h2>{text.register}</h2>
      <form onSubmit={onSubmitHandler} className="input-register">
        <label htmlFor="name">{text.name}</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={onNameChange}
          required
        />

        <label htmlFor="email">{text.email}</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={onEmailChange}
          required
        />

        <label htmlFor="password">{text.password}</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={onPasswordChange}
          minLength={6}
          required
        />

        <label htmlFor="confirmPassword">{text.confirmPassword}</label>
        <input
          type="password"
          id="confirmPassword"
          value={confirmPassword}
          onChange={onConfirmPasswordChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? text.loading : text.register}
        </button>
      </form>

      <p>
        Sudah punya akun? <Link to="/login">{text.login}</Link>
      </p>
    </div>
  );
}

export default RegisterPage;
