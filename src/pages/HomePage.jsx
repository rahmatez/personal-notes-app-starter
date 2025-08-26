import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getActiveNotes, deleteNote, archiveNote } from "../utils/network-data";
import { useLocale } from "../contexts/LocaleContext.jsx";
import SearchBar from "../components/SearchBar";
import NotesList from "../components/NotesList";
import Loading from "../components/Loading";

function HomePage() {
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
    const { error, data } = await getActiveNotes();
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

  const onArchiveHandler = async (id) => {
    const { error } = await archiveNote(id);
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
      <h2>{text.activeNotes}</h2>
      <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
      {filteredNotes.length > 0 ? (
        <NotesList
          notes={filteredNotes}
          onDelete={onDeleteHandler}
          onArchive={onArchiveHandler}
        />
      ) : (
        <div className="notes-list-empty">
          <p>{text.noNotes}</p>
        </div>
      )}
      <div className="homepage__action">
        <Link to="/notes/new" className="action" title={text.addNote}>
          ➕
        </Link>
      </div>
    </>
  );
}

export default HomePage;
