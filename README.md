# Aplikasi Catatan Pribadi

Aplikasi Single Page Application (SPA) untuk mengelola catatan pribadi menggunakan React.

## Fitur Utama

### ✅ Kriteria Utama

1. **2 Halaman Berbeda**: Halaman daftar catatan dan detail catatan
2. **Daftar Catatan**: Menampilkan daftar catatan dengan data awal, conditional rendering untuk state kosong
3. **Detail Catatan**: Menampilkan catatan tunggal dengan path parameter, dapat diakses langsung via URL
4. **Tambah Catatan**: Menggunakan controlled component, form input dengan contentEditable untuk rich text
5. **Hapus Catatan**: Tombol hapus tersedia di halaman detail dan daftar catatan

### ✅ Kriteria Opsional

1. **Arsip Catatan**: Halaman khusus untuk catatan terarsip, tombol arsip/batal arsip
2. **Pencarian Catatan**: Fitur pencarian dengan query parameter, shareable URL
3. **404 Page**: Halaman khusus untuk URL yang tidak ditemukan

## Struktur Folder

```
src/
├── components/           # React Components
│   ├── Header.jsx       # Navigasi header
│   ├── SearchBar.jsx    # Komponen pencarian
│   ├── NotesList.jsx    # Daftar catatan
│   ├── NoteItem.jsx     # Item catatan individual
│   └── NoteInput.jsx    # Form input catatan (Class Component)
├── pages/               # Komponen halaman
│   ├── HomePage.jsx     # Halaman utama (catatan aktif)
│   ├── DetailPage.jsx   # Halaman detail catatan
│   ├── AddNotePage.jsx  # Halaman tambah catatan
│   ├── ArchivePage.jsx  # Halaman catatan arsip
│   └── NotFoundPage.jsx # Halaman 404
├── styles/
│   └── style.css        # Styling CSS
├── utils/
│   ├── index.js         # Utility functions
│   └── local-data.js    # Data management functions
├── App.jsx              # Komponen utama aplikasi
└── index.jsx            # Entry point
```

## Fitur Teknis

### Routing

- `/` - Halaman utama (catatan aktif)
- `/notes/new` - Tambah catatan baru
- `/notes/:id` - Detail catatan
- `/archive` - Catatan arsip
- `*` - 404 page

### State Management

- Data disimpan di memori (local state)
- Menggunakan utility functions dari `local-data.js`

### Rich Text Editor

- Menggunakan `contentEditable` untuk input body catatan
- HTML formatted text rendering dengan `html-react-parser`

### Search & Filter

- Pencarian berdasarkan judul catatan
- URL query parameter untuk shareable search (`?search=keyword`)
- Filter realtime saat mengetik

## Dependencies

- **react**: ^18.2.0
- **react-dom**: ^18.2.0
- **react-router-dom**: Untuk routing SPA
- **html-react-parser**: Untuk rendering HTML formatted text
- **vite**: Build tool dan dev server

## Menjalankan Aplikasi

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build untuk production
npm run build

# Preview build
npm run preview
```

## Konfigurasi

- **Port default**: http://localhost:5173/
- **Build tool**: Vite
- **CSS**: Vanilla CSS dengan CSS Variables untuk theming

## Catatan Implementasi

### Class vs Function Components

- **Class Component**: `NoteInput` - menggunakan state dan lifecycle methods
- **Function Components**: Komponen lainnya menggunakan React Hooks

### Controlled Components

- Form input menggunakan controlled components
- Character limit untuk judul catatan (50 karakter)
- Real-time character counter

### Data Persistence

- Data disimpan di memori, akan hilang saat refresh
- Menggunakan fungsi utility yang tersedia di starter project

### Responsive Design

- Grid layout yang responsive untuk daftar catatan
- Mobile-first approach
- Breakpoints untuk tablet dan desktop

## Browser Support

Aplikasi ini mendukung browser modern yang mendukung:

- ES6+ features
- CSS Grid
- CSS Variables
- contentEditable API
