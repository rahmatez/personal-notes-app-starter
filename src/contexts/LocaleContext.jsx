import React, { createContext, useState, useContext, useEffect } from "react";

const LocaleContext = createContext();

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
};

const localeData = {
  id: {
    // Navigation
    appTitle: "Aplikasi Catatan Pribadi",
    notes: "Catatan",
    archiveNav: "Arsip",

    // Pages
    activeNotes: "Catatan Aktif",
    archivedNotes: "Catatan Arsip",
    addNote: "Buat Catatan",
    noteDetail: "Detail Catatan",

    // Forms
    login: "Masuk",
    register: "Daftar",
    logout: "Keluar",
    name: "Nama",
    email: "Email",
    password: "Kata Sandi",
    confirmPassword: "Konfirmasi Kata Sandi",
    title: "Judul",
    body: "Isi Catatan",

    // Actions
    save: "Simpan",
    delete: "Hapus",
    archiveAction: "Arsipkan",
    unarchive: "Pindahkan",
    search: "Cari catatan...",

    // Messages
    noNotes: "Tidak ada catatan",
    noArchive: "Arsip kosong",
    notFound: "Halaman Tidak Ditemukan",
    notFoundDesc: "Halaman yang Anda cari tidak dapat ditemukan.",
    backHome: "Kembali ke Beranda",
    charactersLeft: "Sisa karakter",
    loading: "Memuat...",

    // Placeholders
    secretNote: "Catatan rahasia",
    noteBody: "Sebenarnya saya adalah ...",
  },
  en: {
    // Navigation
    appTitle: "Personal Notes App",
    notes: "Notes",
    archiveNav: "Archive",

    // Pages
    activeNotes: "Active Notes",
    archivedNotes: "Archived Notes",
    addNote: "Add Note",
    noteDetail: "Note Detail",

    // Forms
    login: "Login",
    register: "Register",
    logout: "Logout",
    name: "Name",
    email: "Email",
    password: "Password",
    confirmPassword: "Confirm Password",
    title: "Title",
    body: "Note Body",

    // Actions
    save: "Save",
    delete: "Delete",
    archiveAction: "Archive",
    unarchive: "Unarchive",
    search: "Search notes...",

    // Messages
    noNotes: "No notes available",
    noArchive: "Archive is empty",
    notFound: "404 - Page Not Found",
    notFoundDesc: "The page you are looking for could not be found.",
    backHome: "Back to Home",
    charactersLeft: "Characters left",
    loading: "Loading...",

    // Placeholders
    secretNote: "Secret note",
    noteBody: "Actually I am ...",
  },
};

export const LocaleProvider = ({ children }) => {
  const [locale, setLocale] = useState(() => {
    return localStorage.getItem("locale") || "id";
  });

  useEffect(() => {
    localStorage.setItem("locale", locale);
  }, [locale]);

  const toggleLocale = () => {
    setLocale((prevLocale) => (prevLocale === "id" ? "en" : "id"));
  };

  const text = localeData[locale];

  return (
    <LocaleContext.Provider value={{ locale, toggleLocale, text }}>
      {children}
    </LocaleContext.Provider>
  );
};
