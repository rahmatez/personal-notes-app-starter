import React, { useState } from "react";
import { useLocale } from "../contexts/LocaleContext.jsx";

function NoteInput({ addNote }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const { text } = useLocale();
  const maxTitleLength = 50;

  const onTitleChangeHandler = (event) => {
    const titleValue = event.target.value;
    if (titleValue.length <= maxTitleLength) {
      setTitle(titleValue);
    }
  };

  const onBodyChangeHandler = (event) => {
    setBody(event.target.innerHTML);
  };

  const onSubmitHandler = () => {
    addNote({ title, body });
  };

  const remainingChars = maxTitleLength - title.length;

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div className="add-new-page__input">
        <input
          className="add-new-page__input__title"
          type="text"
          placeholder={text.secretNote}
          value={title}
          onChange={onTitleChangeHandler}
        />
        <p className="add-new-page__input__title__char-limit">
          {text.charactersLeft}: {remainingChars}
        </p>
        <div
          className="add-new-page__input__body"
          data-placeholder={text.noteBody}
          contentEditable
          onInput={onBodyChangeHandler}></div>
      </div>
      <div className="add-new-page__action">
        <button
          className="action"
          type="button"
          title={text.save}
          onClick={onSubmitHandler}>
          ✅
        </button>
      </div>
    </form>
  );
}

export default NoteInput;
