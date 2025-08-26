import React from "react";
import { useLocale } from "../contexts/LocaleContext.jsx";

function SearchBar({ keyword, keywordChange }) {
  const { text } = useLocale();

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder={text.search}
        value={keyword}
        onChange={(event) => keywordChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
