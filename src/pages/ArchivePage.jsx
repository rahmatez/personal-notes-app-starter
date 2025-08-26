import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  getArchivedNotes,
  deleteNote,
  unarchiveNote,
} from "../utils/network-data";
import { useLocale } from "../contexts/LocaleContext.jsx";
import SearchBar from "../components/SearchBar";
import NotesList from "../components/NotesList";
import Loading from "../components/Loading";

function ArchivePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState(searchParams.get("search") || "");
  const { text } = useLocale();

  useEffect(() => {
    loadNotes();
  }, []);

  useEffect(() => {
    const searchQuery = searchParams.get("search") || "";
    setKeyword(searchQuery);
  }, [searchParams]);

  const loadNotes = async () => {
    setLoading(true);
    const { error, data } = await getArchivedNotes();
    if (!error) {
      setNotes(data);
    }
    setLoading(false);
  };

  const onDeleteHandler = async (id) => {
    const { error } = await deleteNote(id);
    if (!error) {
      loadNotes();
    }
  };

  const onUnarchiveHandler = async (id) => {
    const { error } = await unarchiveNote(id);
    if (!error) {
      loadNotes();
    }
  };

  const onKeywordChangeHandler = (keyword) => {
    setKeyword(keyword);
    setSearchParams(keyword ? { search: keyword } : {});
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  if (loading) {
    return <Loading />;
  }

  return (
    <>
      <h2>{text.archivedNotes}</h2>
      <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
      {filteredNotes.length > 0 ? (
        <NotesList
          notes={filteredNotes}
          onDelete={onDeleteHandler}
          onUnarchive={onUnarchiveHandler}
        />
      ) : (
        <div className="notes-list-empty">
          <p>{text.noArchive}</p>
        </div>
      )}
    </>
  );
}

export default ArchivePage;
