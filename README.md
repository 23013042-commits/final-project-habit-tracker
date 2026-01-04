# Final Project – Habit Tracker App

## Nama Aplikasi
Habit Tracker

---

## Deskripsi Aplikasi
Habit Tracker adalah aplikasi mobile berbasis Android yang dikembangkan sebagai **Final Project Mata Kuliah Mobile Programming**.  
Aplikasi ini bertujuan untuk membantu pengguna dalam **mencatat, memantau, dan mengelola kebiasaan harian (habit)** secara terstruktur agar pengguna dapat membangun kebiasaan positif secara konsisten.

Melalui aplikasi ini, pengguna dapat menambahkan kebiasaan baru, memberikan deskripsi pada setiap kebiasaan, menandai kebiasaan yang telah diselesaikan setiap hari, serta melihat status penyelesaian kebiasaan tersebut.  
Aplikasi juga menyediakan fitur **mode terang dan gelap (Light/Dark Mode)** untuk kenyamanan pengguna serta **penyimpanan data lokal** sehingga data tetap tersimpan meskipun aplikasi ditutup.

Aplikasi ini dirancang dengan antarmuka yang sederhana, mudah digunakan, dan sesuai dengan kebutuhan pengguna mobile.

---

## Fitur Aplikasi
- Menambahkan habit baru dengan judul dan deskripsi
- Menghapus habit yang tidak diperlukan
- Menandai habit sebagai selesai atau belum selesai setiap hari
- Penyimpanan data habit secara lokal (persistent storage)
- Refresh data tanpa perlu menutup aplikasi
- Mode terang (Light Mode) dan gelap (Dark Mode)
- Tampilan tab navigasi (Home, Tambah, Pengaturan)
- Antarmuka sederhana dan ramah pengguna
- Siap digunakan secara offline

---

## Teknologi yang Digunakan
- React Native
- Expo
- Expo Router
- TypeScript
- AsyncStorage
- Expo Go (untuk menjalankan aplikasi)

---

## Struktur Folder Utama
app/
└─ tabs/
├─ home.tsx // Halaman utama (daftar habit)
├─ tambah.tsx // Halaman tambah habit
├─ pengaturan.tsx // Halaman pengaturan
└─ _layout.tsx // Konfigurasi navigasi tab

utils/
├─ storage.ts // Penyimpanan data habit
├─ notifications.ts // Pengaturan notifikasi (demo)
├─ theme.ts // Konfigurasi tema
└─ theme-context.ts // Context untuk Light/Dark Mode

---

## Cara Menjalankan Aplikasi

### 1. Persiapan Awal
Pastikan perangkat sudah terpasang:
- Node.js
- npm
- Git
- Aplikasi **Expo Go** (Android)

---

### 2. Clone Repository
Buka **VS Code**, lalu buka terminal dan jalankan:
```bash
git clone https://github.com/USERNAME/final-project-habit-tracker.git
Masuk ke folder project:

cd final-project-habit-tracker

3. Install Dependency

Jalankan perintah berikut di terminal:

npm install

4. Menjalankan Aplikasi

Untuk menjalankan aplikasi, gunakan perintah:

npx expo start -c


Keterangan:

-c digunakan untuk membersihkan cache agar tidak terjadi error.

5. Menjalankan di Expo Go

Setelah perintah dijalankan, terminal akan menampilkan QR Code

Buka aplikasi Expo Go di perangkat Android

Pilih menu Scan QR Code

Arahkan kamera ke QR Code yang tampil di terminal

Aplikasi akan terbuka dan siap digunakan

6. Menghentikan Server

Untuk menghentikan server Expo:

Kembali ke terminal

Tekan:

Ctrl + C


Server akan berhenti dan aplikasi tidak lagi berjalan

Catatan Penggunaan

Data habit disimpan secara lokal pada perangkat

Aplikasi tetap dapat digunakan tanpa koneksi internet

Fitur notifikasi bersifat demo sesuai keterbatasan Expo Go

Untuk notifikasi penuh, aplikasi dapat dibuild dalam mode production

Anggota Kelompok

Hastefino Kawulur (23013042)

Yohanis Charles Rotty (23013034)

Zincler Lengkong (23013050)

Andre Gosal (20013060)

Reiner Penda (23013059)

Penutup
Aplikasi Habit Tracker ini diharapkan dapat membantu pengguna dalam membangun kebiasaan positif secara konsisten serta menjadi sarana pembelajaran penerapan pengembangan aplikasi mobile menggunakan React Native dan Expo.