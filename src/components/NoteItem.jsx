import React from "react";
import { Link } from "react-router-dom";
import { showFormattedDate } from "../utils";
import { useLocale } from "../contexts/LocaleContext.jsx";
import parser from "html-react-parser";

function NoteItem({
  id,
  title,
  body,
  createdAt,
  archived,
  onDelete,
  onArchive,
  onUnarchive,
}) {
  const { text } = useLocale();

  return (
    <div className="note-item">
      <h3 className="note-item__title">
        <Link to={`/notes/${id}`}>{title}</Link>
      </h3>
      <p className="note-item__createdAt">{showFormattedDate(createdAt)}</p>
      <div className="note-item__body">{parser(body)}</div>
      <div className="note-item__action">
        <button
          className="action"
          onClick={() => onDelete(id)}
          title={text.delete}>
          🗑️
        </button>
        {archived ? (
          <button
            className="action"
            onClick={() => onUnarchive(id)}
            title={text.unarchive}>
            📂
          </button>
        ) : (
          <button
            className="action"
            onClick={() => onArchive(id)}
            title={text.archiveAction}>
            📁
          </button>
        )}
      </div>
    </div>
  );
}

export default NoteItem;
