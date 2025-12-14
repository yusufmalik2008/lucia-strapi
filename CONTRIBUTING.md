# 📋 CONTRIBUTING.md

```markdown
# Panduan Berkontribusi

Terima kasih atas ketertarikan Anda untuk berkontribusi pada proyek **Lucia-Strapi Portfolio**! Panduan ini akan membantu Anda memahami proses kontribusi.

## 🎯 Tipe Kontribusi yang Dicari

1. **Perbaikan bug** - Laporkan atau perbaiki bug yang ditemukan
2. **Fitur baru** - Tambahkan komponen atau fitur yang berguna
3. **Perbaikan dokumentasi** - Bantu perbaiki atau terjemahkan dokumentasi
4. **Optimasi** - Tingkatkan performa atau pengalaman developer
5. **Testing** - Tambahkan atau perbaiki test cases

## 📝 Kode Etika

Proyek ini mengikuti **Kode Etika Kontributor** (Contributor Covenant). Dengan berpartisipasi, Anda diharapkan untuk menghormati kode etika ini.

## 🚀 Cara Memulai

### 1. Setup Lingkungan Pengembangan
```bash
# Fork repository
git clone https://github.com/YOUR_USERNAME/lucia-strapi.git
cd lucia-strapi

# Install dependencies untuk kedua bagian
cd backend && bun install
cd ../frontend && bun install
2. Buat Branch
bash
git checkout -b nama-branch-anda
# Contoh:
# git checkout -b fix-typo-readme
# git checkout -b add-dark-mode
3. Lakukan Perubahan
Pastikan kode mengikuti konvensi yang ada

Test perubahan Anda secara lokal

Update dokumentasi jika diperlukan

4. Commit Perubahan
bash
git add .
git commit -m "Jenis: Deskripsi singkat perubahan"

# Format commit message:
# fix: memperbaiki bug pada loading component
# feat: menambahkan dark mode toggle
# docs: memperbarui dokumentasi setup
# style: memperbaiki formatting kode
# refactor: restrukturisasi komponen ProjectCard
5. Push dan Buat Pull Request
bash
git push origin nama-branch-anda
Kemudian buka GitHub dan buat Pull Request.

🔧 Standar Kode
TypeScript/JavaScript
Gunakan TypeScript untuk type safety

Ikuti konvensi naming yang ada

Komentar kode yang kompleks

Styling
Gunakan Tailwind CSS utility classes

Pastikan responsif di berbagai ukuran layar

Pertahankan konsistensi design system

Struktur File
Komponen di folder components/

Halaman di folder app/ (Next.js App Router)

Utility functions di folder lib/

🧪 Testing
Sebelum membuat PR:

Jalankan proyek di mode lokal

Test fitur yang ditambahkan/diubah

Pastikan tidak ada error di console

Verifikasi di berbagai browser (Chrome, Firefox)

📖 Dokumentasi
Update README jika menambah fitur baru

Dokumentasi dalam Bahasa Indonesia atau Inggris

Sertakan screenshots jika relevan

❓ Mencari Issue untuk Dikerjakan
Lihat label:

good first issue - cocok untuk kontributor baru

help wanted - butuh bantuan

bug - perbaikan bug

🐛 Melaporkan Bug
Gunakan template issue:

Deskripsi bug - Apa yang terjadi?

Langkah reproduksi - Bagaimana cara membuat bug muncul?

Perilaku yang diharapkan - Apa yang seharusnya terjadi?

Screenshots - Jika applicable

Environment - OS, Browser, Versi Node.js

💡 Mengusulkan Fitur Baru
Cek dulu apakah fitur sudah diusulkan/ditolak sebelumnya

Jelaskan masalah yang akan diselesaikan

Sertakan contoh use case

Outline implementasi jika memungkinkan

📬 Pertanyaan?
Buka Discussion di GitHub

Atau buat Issue dengan label question

🙏 Ucapan Terima Kasih
Setiap kontribusi, sekecil apapun, sangat dihargai! Terima kasih telah membantu membuat proyek ini lebih baik.

Dokumen ini terinspirasi dari Contributor Covenant dan best practices open source lainnya.

text

## 🎯 Langkah Selanjutnya

1. **Simpan kedua file** di root folder project Anda (`lucia-strapi/`)
2. **Commit dan push** ke GitHub:
   ```bash
   git add README.md CONTRIBUTING.md
   git commit -m "docs: add README and CONTRIBUTING in Bahasa Indonesia"
   git push origin main
