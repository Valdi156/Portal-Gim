# 🎮 Portal Gim Esemkasa

Portal Gim Esemkasa adalah platform showcase koleksi game hasil karya siswa **SMK Negeri 1 Banyuwangi**, khususnya dari jurusan **PPLG (Pengembangan Perangkat Lunak dan Gim)**. Website ini dirancang dengan antarmuka modern, responsif, dan interaktif.

---

## 🚀 Fitur & Halaman

Website ini terdiri dari beberapa halaman utama:

1.  **🏠 Home (`index.html`)**
    - Halaman utama dengan Hero Section yang memukau.
    - Slider interaktif menggunakan Alpine.js untuk menampilkan game unggulan.
    - Preview koleksi game terbaru dan terpopuler.
2.  **🕹️ All Games (`allgame.html`)**
    - Katalog lengkap seluruh game yang tersedia di Portal Gim.
    - Dilengkapi dengan sistem filter kategori (Puzzle, Action, RPG, dll).
3.  **📖 About (`about.html`)**
    - Informasi mendalam tentang visi dan misi Portal Gim Esemkasa.
    - Profil jurusan PPLG SMK Negeri 1 Banyuwangi.
4.  **📝 Blog (`blog.html`)**
    - Halaman berita dan artikel terbaru seputar dunia pengembangan game dan aktivitas di sekolah.
5.  **🔍 Detail Game (`detail_game.html`)**
    - Informasi spesifik mengenai satu judul game, termasuk deskripsi, screenshot, dan tombol main.

---

## 🛠️ Tech Stack

Project ini dibangun menggunakan teknologi modern untuk performa terbaik:

- **Vite**: Build tool super cepat untuk pengembangan web modern.
- **Tailwind CSS v4**: Framework CSS utility-first untuk styling yang presisi dan premium.
- **Alpine.js**: Framework JavaScript ringan untuk menangani logika interaktif seperti Slider dan Mobile Menu.
- **HTML5 & Vanilla JS**: Struktur dasar yang semantik dan bersih.

---

## 📂 Struktur Folder

```
portal-gim/
├── public/
│   ├── components/       # Komponen reusable (Navbar, Footer)
│   ├── images/           # Asset gambar dan ikon
│   └── vite.svg
├── src/
│   ├── style.css         # Entry point CSS Tailwind
│   └── main.js           # Entry point JavaScript
├── index.html            # Halaman utama
├── about.html            # Halaman About
├── allgame.html          # Halaman Katalog Game
├── blog.html             # Halaman Blog
├── detail_game.html      # Halaman Detail Game
├── package.json          # Konfigurasi project & dependencies
├── vite.config.ts        # Konfigurasi Vite
└── README.md             # Dokumentasi ini
```

---

## ⚙️ Cara Instalasi & Menjalankan Lokal

Ikuti langkah-langkah berikut untuk menjalankan project ini di komputer Anda:

### 1. Clone Repositori

Gunakan perintah `git clone` untuk menyalin project ini:

```bash
git clone https://github.com/UsernameAnda/portal-gim.git
```

_(Ganti URL dengan link repositori yang sesuai)_

### 2. Masuk ke Folder Project

```bash
cd portal-gim
```

### 3. Instalasi Dependencies

Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/). Project ini menggunakan **Tailwind CSS v4** dengan integrasi **Vite**.

Untuk menginstal semua library yang dibutuhkan (termasuk Vite), jalankan:

```bash
npm install
```

Atau jika Anda membangun dari awal, instalasi utamanya adalah:

```bash
npm install tailwindcss @tailwindcss/vite
```

### 4. Jalankan Server Pengembangan

Gunakan perintah ini untuk melihat website di browser secara real-time:

```bash
npm run dev
```

Setelah dijalankan, buka alamat yang muncul di terminal (biasanya `http://localhost:5173`).

---

## 🏗️ Build untuk Produksi

Jika Anda ingin membuat bundle siap deploy ke hosting:

```bash
npm run build
```

Hasil build akan berada di folder `dist/`.

---

## 🏫 Credits

Dikembangkan oleh siswa **PPLG SMK Negeri 1 Banyuwangi**.

_“Start Your Adventure Now!”_
