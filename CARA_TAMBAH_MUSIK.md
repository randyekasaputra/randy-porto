# 🎵 Cara Menambahkan Musik Hindia ke Website

## Metode 1: File Lokal (Paling Mudah)

### Langkah 1: Download File Audio
1. Download lagu Hindia dalam format MP3 dari sumber legal
2. Pastikan kualitas audio bagus (minimal 128kbps)

### Langkah 2: Simpan File
Buat struktur folder seperti ini:
```
folio/
├── index.html
├── style.css
├── script.js
└── audio/
    └── hindia/
        ├── secukupnya.mp3      ← LAGU UTAMA
        ├── evakuasi.mp3
        ├── rumah-ke-rumah.mp3
        ├── evaluasi.mp3
        ├── menari-dengan-bayangan.mp3
        └── berdiri-di-depan.mp3
```

### Langkah 3: Selesai!
File sudah siap digunakan. Audio player akan otomatis mendeteksi file tersebut.

## Metode 2: URL Online

Jika file audio ada di hosting online, berikan URL-nya dan saya akan update kodenya.

## Metode 3: Streaming Service

Untuk penggunaan komersial, pertimbangkan menggunakan:
- Spotify Web API
- SoundCloud Embed
- YouTube Music API

## ⚠️ Catatan Penting

1. **Hak Cipta**: Pastikan Anda memiliki izin untuk menggunakan file audio
2. **Format File**: Gunakan MP3 atau OGG untuk kompatibilitas browser
3. **Ukuran File**: Usahakan file tidak terlalu besar (max 5MB per lagu)
4. **Kualitas**: 128kbps sudah cukup untuk web

## 🔧 Troubleshooting

**Jika audio tidak berbunyi:**
1. Periksa path file (harus sesuai dengan struktur folder)
2. Pastikan format file didukung browser
3. Cek console browser untuk error messages
4. Pastikan server mendukung streaming audio

**Jika tombol play tidak berfungsi:**
1. Klik di area website terlebih dahulu (browser memerlukan interaksi user)
2. Periksa apakah file audio berhasil dimuat
3. Cek volume browser dan sistem

## 📱 Fitur Audio Player

- **Play/Pause**: Klik tombol atau tekan Space
- **Previous/Next**: Klik tombol atau gunakan Arrow Keys
- **Volume**: Gunakan slider volume
- **Auto Play**: Otomatis lanjut ke lagu berikutnya
- **Visual Effects**: Tombol berkedip saat lagu diputar

## 🎯 File Prioritas

Mulai dengan file `secukupnya.mp3` karena ini adalah lagu utama yang akan diputar pertama kali.
