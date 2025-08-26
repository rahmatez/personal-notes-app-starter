import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addNote } from "../utils/network-data";
import { useLocale } from "../contexts/LocaleContext.jsx";
import NoteInput from "../components/NoteInput";

function AddNotePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { text } = useLocale();

  const onAddNoteHandler = async ({ title, body }) => {
    setLoading(true);
    const { error } = await addNote({ title, body });
    if (!error) {
      navigate("/");
    }
    setLoading(false);
  };

  return (
    <div className="add-new-page">
      <h2>{text.addNote}</h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <NoteInput addNote={onAddNoteHandler} />
      )}
    </div>
  );
}

export default AddNotePage;
