# Panduan Portfolio — Muhammad Arkan Al Mutawally

Website portfolio ini dibuat ringan (HTML, CSS, dan JavaScript murni) agar mudah kamu edit sendiri dan gratis di-online-kan supaya bisa dicari di Google.

## 1. Cara Melihat Website di Komputer
Cukup buka file `index.html` dengan klik dua kali (akan terbuka di Chrome/Edge).

---

## 2. Cara Menambahkan Foto Kamu
1. Siapkan foto kamu (rasio potret seperti `4:5` atau `3:4` paling bagus).
2. Ganti nama file fotonya menjadi **`foto-arkan.jpg`** (boleh juga `.jpeg`, `.png`, atau `.webp`).
3. Taruh di dalam folder: `assets/foto-arkan.jpg`.
4. Refresh browser — foto kamu akan otomatis menggantikan avatar inisial `MA`!

---

## 3. Cara Mengisi Kontak, Project, dan Sertifikat Dicoding
Semua isi website diatur dari **satu file**: `js/data.js`.

- **Kontak & Sosmed**: buka bagian `contacts` lalu isi email, GitHub, LinkedIn, Instagram, atau profil Dicoding kamu.
- **Project**: buka bagian `projects`.
  - Ganti judul, kategori (`Web`, `Gim`, `Mobile`, atau `Lainnya`), deskripsi, teknologi, `demoUrl`, dan `repoUrl`.
  - Taruh screenshot project di folder `assets/project/`, lalu isi contoh: `image: "assets/project/nama-file.png"`.
  - Hapus baris `isTemplate: true` agar label berubah dari **Contoh** menjadi **Selesai**/**Proses**.
- **Sertifikat Dicoding**: buka bagian `certificates`.
  - Simpan gambar sertifikat dari Dicoding ke folder `assets/sertifikat/`.
  - Isi `title`, `date`, `credentialId`, `image`, dan `verifyUrl` (link resmi dari Dicoding seperti `https://www.dicoding.com/certificates/...`).
  - Hapus baris `isTemplate: true` agar status berubah menjadi **Terverifikasi**.

---

## 4. Cara Meng-online-kan Gratis (Agar Bisa Diakses Semua Orang)

### Opsi A — GitHub Pages (Gratis & Paling Mudah)
1. Buat akun di [github.com](https://github.com) jika belum punya.
2. Buat repository baru bernama **`portfolio-arkan`** (set ke **Public**).
3. Upload seluruh isi folder `portfolio-arkan` (`index.html`, `css/`, `js/`, `assets/`, `robots.txt`, `sitemap.xml`).
4. Masuk ke menu **Settings → Pages**.
5. Di bagian **Source**, pilih **Deploy from a branch**, branch **`main`**, folder **`/ (root)`**, lalu klik **Save**.
6. Tunggu 1–2 menit. Website kamu akan online di:
   `https://USERNAME-KAMU.github.io/portfolio-arkan/`

### Opsi B — Vercel / Netlify (Bisa Pakai URL Lebih Pendek)
1. Upload folder ini ke GitHub (atau drag & drop folder ke [app.netlify.com/drop](https://app.netlify.com/drop)).
2. Kamu akan langsung mendapat link `https://nama-kamu.vercel.app` atau `https://nama-kamu.netlify.app`.

---

## 5. Cara Agar Muncul di Pencarian Google
Website yang baru online tidak langsung muncul otomatis di Google — perlu didaftarkan sekali (gratis):

1. Setelah website online, ganti tulisan `https://USERNAME.github.io/portfolio-arkan/` dengan **URL asli kamu** di 3 file ini:
   - `index.html` (bagian `canonical`, `og:url`, `og:image`, dan `JSON-LD`)
   - `robots.txt`
   - `sitemap.xml`
2. Buka [Google Search Console](https://search.google.com/search-console).
3. Tambahkan alamat website kamu sebagai **Property** (pilih **URL prefix**).
4. Verifikasi kepemilikan (paling mudah pilih metode **HTML tag**, lalu tempel tag `<meta>` yang diberikan Google ke dalam `<head>` di `index.html`, kemudian upload ulang).
5. Setelah terverifikasi, masuk ke menu **Sitemaps** dan masukkan `sitemap.xml`, lalu klik **Submit**.
6. Masuk ke **URL Inspection**, tempel alamat utama website kamu, lalu klik **Request Indexing**.
7. Tunggu beberapa hari sampai 1–2 minggu agar Google mengindeks nama **Muhammad Arkan Al Mutawally**.
