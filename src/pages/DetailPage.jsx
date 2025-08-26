import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getNote,
  deleteNote,
  archiveNote,
  unarchiveNote,
} from "../utils/network-data";
import { showFormattedDate } from "../utils";
import { useLocale } from "../contexts/LocaleContext.jsx";
import parser from "html-react-parser";
import Loading from "../components/Loading";
import NotFoundPage from "./NotFoundPage";

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const { text } = useLocale();

  useEffect(() => {
    loadNote();
  }, [id]);

  const loadNote = async () => {
    setLoading(true);
    const { error, data } = await getNote(id);
    if (!error) {
      setNote(data);
    } else {
      setNote(undefined);
    }
    setLoading(false);
  };

  const onDeleteHandler = async () => {
    const { error } = await deleteNote(id);
    if (!error) {
      navigate("/");
    }
  };

  const onArchiveHandler = async () => {
    const { error } = await archiveNote(id);
    if (!error) {
      navigate("/");
    }
  };

  const onUnarchiveHandler = async () => {
    const { error } = await unarchiveNote(id);
    if (!error) {
      navigate("/");
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (note === undefined) {
    return <NotFoundPage />;
  }

  if (!note) {
    return <div>Note not found</div>;
  }

  return (
    <div className="detail-page">
      <h3 className="detail-page__title">{note.title}</h3>
      <p className="detail-page__createdAt">
        {showFormattedDate(note.createdAt)}
      </p>
      <div className="detail-page__body">{parser(note.body)}</div>
      <div className="detail-page__action">
        <button
          className="action"
          onClick={onDeleteHandler}
          title={text.delete}>
          🗑️
        </button>
        {note.archived ? (
          <button
            className="action"
            onClick={onUnarchiveHandler}
            title={text.unarchive}>
            📂
          </button>
        ) : (
          <button
            className="action"
            onClick={onArchiveHandler}
            title={text.archive}>
            📁
          </button>
        )}
      </div>
    </div>
  );
}

export default DetailPage;
