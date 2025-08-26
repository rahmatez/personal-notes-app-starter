import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as loginAPI, putAccessToken } from "../utils/network-data";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useLocale } from "../contexts/LocaleContext.jsx";
import useInput from "../hooks/useInput";

function LoginPage() {
  const [email, onEmailChange] = useInput("");
  const [password, onPasswordChange] = useInput("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { text } = useLocale();
  const navigate = useNavigate();

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);

    const { error, data } = await loginAPI({ email, password });

    if (!error) {
      putAccessToken(data.accessToken);
      login(data);
      navigate("/");
    }

    setLoading(false);
  };

  return (
    <div className="auth-page">
      <h2>{text.login}</h2>
      <form onSubmit={onSubmitHandler} className="input-login">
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
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? text.loading : text.login}
        </button>
      </form>

      <p>
        Belum punya akun? <Link to="/register">{text.register}</Link>
      </p>
    </div>
  );
}

export default LoginPage;
