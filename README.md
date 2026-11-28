# 🌌 Personal Portfolio - Dark Mode Space Theme

Website portofolio personal bertema antariksa (galaxy darkmode) yang dirancang secara modern, elegan, responsif, dan kaya akan animasi interaktif kosmik.

---

## ✨ Fitur Utama

1. **Darkmode Deep Space Aesthetic**:
   - Latar belakang hitam pekat kosmik (`#02040a`) dipadu dengan partikel bintang dinamis HTML5 Canvas.
   - Bintang berkedip (*twinkle*), efek paralaks saat kursor bergerak, konstelasi garis tipis di dekat kursor, dan meteor (*shooting stars*) yang melintas sesekali.
   - Pendaran kabut nebula gradasi halus (*cyan, electric blue, purple*) yang melayang lembut.

2. **Floating Navbar (Melayang di Tengah Atas)**:
   - Posisi melayang di bagian tengah atas layar (`fixed top-6 left-1/2 -translate-x-1/2`).
   - Efek *glassmorphism frosted-glass* dengan **glow biru neon** luar dan dalam.
   - Indikator halaman aktif yang otomatis berganti saat scroll (*ScrollSpy*).
   - Menu drawer responsif untuk tampilan layar smartphone.

3. **Halaman Utama (Hero Section)**:
   - Nama besar dengan teks gradasi kosmik mengkilap.
   - Animasi ketik otomatis (*typing effect*) dinamis: *"Junior Developer"*, *"Frontend Enthusiast"*, *"Creative Web Explorer"*, dll.
   - Tombol aksi utama dengan efek sapuan cahaya (*light sweep*), tombol kontak, dan tombol unduh CV.
   - Indikator telemetri status ketersediaan kerja (*Open to Work*).

4. **Section About Me (Tentang Saya)**:
   - Bingkai foto profil dengan cincin orbit kosmik berputar (*rotating orbit ring*) dan satelit bercahaya.
   - *Floating badge* penanda pengalaman dan status.
   - Narasi pengenalan diri, keunggulan kunci, dan kartu statistik interaktif.

5. **Section Keahlian & Teknologi**:
   - Kartu 3D tilt yang merespons pergerakan kursor mouse.
   - Indikator *progress bar* bercahaya untuk skill Frontend, Backend, dan Tools (Git, VS Code, Figma, dll).
   - *Tag cloud* teknologi modern.

6. **Section Proyek & Portofolio**:
   - Filter kategori interaktif (*Semua, Web App, Dashboard, AI*).
   - Kartu proyek bergaya konsol futuristik lengkap dengan tag teknologi, tautan *Live Preview*, dan repositori GitHub.

7. **Section Perjalanan & Pengalaman**:
   - Garis konstelasi vertikal yang menghubungkan *milestone* pendidikan dan eksplorasi coding.

8. **Section Kontak & Form Transmisi**:
   - Formulir pesan bergaya terminal kosmik.
   - Simulasi pengiriman pesan dengan animasi *loading spinner* dan notifikasi toast kosmik saat berhasil terkirim.
   - Tautan langsung ke Email, WhatsApp, GitHub, LinkedIn, dan Instagram.

---

## 📁 Struktur Berkas

```
Portfolio/
├── index.html                   # Berkas utama HTML
├── style.css                    # Berkas styling CSS khusus kosmik, glow, dan animasi
├── script.js                    # Logika canvas bintang, typing effect, nav scroll, filter
├── README.md                    # Dokumentasi & panduan kustomisasi
└── assets/
    └── images/
        ├── profile-placeholder.svg   # Placeholder foto profil astronot kosmik
        ├── project-1.svg             # Mockup proyek 1 (AstroMart E-Commerce)
        ├── project-2.svg             # Mockup proyek 2 (Orbit Radar Dashboard)
        └── project-3.svg             # Mockup proyek 3 (Nova AI Assistant)
```

---

## 🚀 Cara Menjalankan Website

Anda dapat langsung membuka portofolio ini dengan beberapa cara mudah:

### Cara 1 (Paling Mudah - Langsung di Browser):
1. Buka folder `c:\Gemini\Portfolio` di File Explorer Anda.
2. Klik ganda pada berkas **`index.html`**.
3. Portofolio akan langsung terbuka di browser pilihan Anda (Google Chrome, Edge, Firefox, dll).

### Cara 2 (Menggunakan Local Server / Node.js):
Buka terminal di folder ini dan jalankan salah satu perintah:
```bash
npx serve .
```
atau dengan Python:
```bash
python -m http.server 3000
```
Lalu buka alamat `http://localhost:3000` di browser.

---

## 🎨 Panduan Mengganti Asset, Foto, & Teks

### 1. Mengganti Foto Profil Anda:
- Siapkan foto profil Anda (disarankan format **JPG/PNG/WEBP**, rasio persegi `1:1`, misalnya ukuran `500x500 px`).
- Letakkan file foto Anda di dalam folder: `assets/images/foto-saya.jpg`.
- Buka berkas **`index.html`**, cari baris sekitar line 160:
  ```html
  <img 
    src="assets/images/profile-placeholder.svg" 
    alt="Foto Profil Pengembang" 
    id="profile-img"
    class="avatar-img hover:scale-105 transition-transform duration-500" 
  />
  ```
- Ganti `src="assets/images/profile-placeholder.svg"` menjadi `src="assets/images/foto-saya.jpg"`.

### 2. Mengganti Nama & Teks Utama:
- Buka berkas **`index.html`**:
  - Cari teks `<span class="text-gradient-cosmic text-glow-blue">Alex Pratama</span>` dan ganti dengan nama lengkap Anda.
  - Untuk logo di navbar, cari teks `DevSpace` di bagian `<nav class="floating-navbar">`.

### 3. Mengubah Teks Animasi Ketik (Role):
- Buka berkas **`script.js`**, cari variabel `roles` di dalam fungsi `initTypingEffect()` (sekitar baris 248):
  ```javascript
  const roles = [
    'Junior Developer',
    'Frontend Enthusiast',
    'Creative Web Explorer',
    'JavaScript / React Builder',
    'Fast Learner & Innovator'
  ];
  ```
- Tambahkan atau ubah kata-kata sesuai dengan keahlian dan minat Anda.

### 4. Mengganti Gambar & Deskripsi Proyek:
- Untuk setiap kartu proyek pada bagian `<section id="proyek">`, Anda dapat mengubah:
  - `src="assets/images/project-1.svg"` ke gambar tangkapan layar (*screenshot*) asli proyek Anda (rasio disarankan `16:10` atau `16:9`, contoh: `800x500 px`).
  - Judul proyek, deskripsi, tag teknologi, serta tautan `href="#"` pada *Live Preview* dan *GitHub*.

### 5. Mengganti Email, WhatsApp, dan Media Sosial:
- Pada bagian `<section id="kontak">`:
  - Ubah email `alex.developer@example.com` menjadi email aktif Anda.
  - Ubah nomor kontak WhatsApp/Telegram.
  - Perbarui URL pada ikon sosial media (`github.com`, `linkedin.com`, `instagram.com`) menuju akun profil Anda.
