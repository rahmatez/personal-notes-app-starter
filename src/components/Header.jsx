import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useTheme } from "../contexts/ThemeContext.jsx";
import { useLocale } from "../contexts/LocaleContext.jsx";

function Header() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale, text } = useLocale();

  return (
    <header>
      <h1>
        <Link to="/">{text.appTitle}</Link>
      </h1>

      {user && (
        <nav className="navigation">
          <ul>
            <li>
              <Link to="/">{text.notes}</Link>
            </li>
            <li>
              <Link to="/archive">{text.archiveNav}</Link>
            </li>
          </ul>
        </nav>
      )}

      <div className="header-actions">
        <button className="toggle-theme" onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        <button className="toggle-locale" onClick={toggleLocale}>
          {locale === "id" ? "EN" : "ID"}
        </button>

        {user && (
          <button className="button-logout" onClick={logout}>
            <span>👤</span>
            {text.logout}
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;
