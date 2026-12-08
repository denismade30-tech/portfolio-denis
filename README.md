# Personal Portfolio Website — Denis

Website portofolio pribadi milik **I Made Denis Sastra Wiguna** (siswa jurusan Rekayasa Perangkat Lunak di **SMK TI Bali Global Denpasar**) untuk menampilkan profil profesional, keahlian, proyek hasil belajar, kontak, serta mini-game Snake interaktif.

## URL Website

- **Live Demo:** *Akan ditambahkan setelah proses deploy ke Vercel selesai.*
- **Repository GitHub:** `https://github.com/denismade30-tech` *(sesuaikan dengan URL repo proyek ini setelah dibuat)*

## Fitur Utama

- **Desain Responsif & Tema Gelap Nyaman:** Menyesuaikan tampilan di HP, tablet, dan desktop dengan tema gelap *charcoal* (tersedia juga pratinjau tema terang lewat parameter `?theme=light` untuk kebutuhan dokumentasi).
- **Home:** *Hero section*, ringkasan profil, foto profil, dan navigasi cepat ke halaman lainnya.
- **About:** Perkenalan singkat, informasi sekolah, jurusan, dan materi yang sedang didalami.
- **Skills:** 6 kartu keahlian dan tools (*HTML5, CSS3, JavaScript, Git & GitHub, VS Code, Browser DevTools*) serta daftar kebiasaan belajar.
- **Projects:** Kartu showcase *Personal Portfolio Website* dan *Mini-Game Snake Sederhana*.
- **Contact:** Hanya menampilkan email (`mailto:` + tombol salin email otomatis) dan tautan media sosial (*GitHub, LinkedIn, Instagram*) tanpa nomor telepon untuk menjaga privasi.
- **Game Snake (`snake.html`):** Permainan Snake berbasis HTML5 `<canvas>` dengan skor, *High Score* (`localStorage`), pilihan kecepatan, tombol *Restart*, kontrol keyboard (`Panah`/`WASD`, `Spasi`, `R`), serta tombol **D-Pad** untuk HP/tablet.

## Teknologi yang Digunakan

- **HTML5** — Struktur halaman statis multi-halaman
- **CSS3** — Tata letak responsif (*Flexbox & CSS Grid*), animasi tombol, dan sistem tema
- **Vanilla JavaScript** — Navigasi mobile, salin email, animasi klik, dan logika game Snake
- **Git & GitHub** — Pengelolaan versi kode (*version control*)

Proyek ini **tidak memerlukan backend, database, maupun dependency npm eksternal**.

## Cara Instalasi

Tidak ada proses `npm install` atau instalasi library tambahan. Cukup unduh atau *clone* repositori ini:

```powershell
git clone https://github.com/denismade30-tech/NAMA-REPO-KAMU.git
cd NAMA-REPO-KAMU
```

## Cara Menjalankan Proyek Secara Lokal

1. **Langsung di Browser:**
   - Buka folder proyek, lalu klik dua kali file `index.html`.
2. **Menggunakan Live Server di VS Code (Disarankan):**
   - Buka folder proyek di Visual Studio Code.
   - Pastikan ekstensi **Live Server** sudah terpasang.
   - Klik kanan pada `index.html` → pilih **Open with Live Server**.

## Struktur Folder

```text
portfolio-smk/
├── index.html          # Halaman Home
├── about.html          # Halaman About
├── skills.html         # Halaman Skills
├── projects.html       # Halaman Projects
├── contact.html        # Halaman Contact (Email & Media Sosial)
├── snake.html          # Halaman Game Snake
├── css/
│   └── style.css       # Styling utama & responsive layout
├── js/
│   ├── main.js         # Script global (navigasi, animasi tombol, salin email)
│   └── snake.js        # Logika game Snake
├── assets/
│   └── images/         # Foto profil (profile.jpg)
├── .gitignore          # Daftar file yang diabaikan Git
└── README.md           # Dokumentasi proyek
```
