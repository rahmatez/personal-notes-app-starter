import React from "react";
import { Link } from "react-router-dom";
import { useLocale } from "../contexts/LocaleContext.jsx";

function NotFoundPage() {
  const { text } = useLocale();

  return (
    <div className="not-found">
      <h2>{text.notFound}</h2>
      <p>{text.notFoundDesc}</p>
      <Link to="/">{text.backHome}</Link>
    </div>
  );
}

export default NotFoundPage;
