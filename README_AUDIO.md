# Instruksi Audio Player

## Cara Menambahkan File Audio Hindia

Untuk menggunakan audio player dengan lagu Hindia yang sebenarnya, ikuti langkah berikut:

### 1. Download File Audio
Download file audio Hindia dalam format MP3 atau OGG dan simpan di folder `audio/hindia/` dengan nama file berikut:

- `secukupnya.mp3` - untuk lagu "Secukupnya" (LAGU UTAMA)
- `evakuasi.mp3` - untuk lagu "Evakuasi"
- `rumah-ke-rumah.mp3` - untuk lagu "Rumah Ke Rumah"
- `evaluasi.mp3` - untuk lagu "Evaluasi"
- `menari-dengan-bayangan.mp3` - untuk lagu "Menari Dengan Bayangan"
- `berdiri-di-depan.mp3` - untuk lagu "Berdiri Di Depan"

### 2. Update File JavaScript
Buka file `script.js` dan ganti URL placeholder di array `hindiaPlaylist` dengan path file lokal:

```javascript
const hindiaPlaylist = [
    {
        title: "Secukupnya - Hindia",
        src: "audio/hindia/secukupnya.mp3"  // LAGU UTAMA
    },
    {
        title: "Evakuasi - Hindia",
        src: "audio/hindia/evakuasi.mp3"
    },
    // ... dan seterusnya
];
```

### 3. Fitur Audio Player
- **Play/Pause**: Klik tombol play/pause atau tekan Space
- **Previous/Next**: Klik tombol prev/next atau gunakan arrow keys
- **Volume Control**: Gunakan slider volume
- **Auto Play**: Lagu akan otomatis lanjut ke lagu berikutnya

### 4. Catatan Penting
- Pastikan file audio memiliki format yang didukung browser (MP3, OGG, WAV)
- File audio harus berada di server yang sama atau menggunakan CORS yang benar
- Browser modern memerlukan interaksi user sebelum memutar audio

### 5. Troubleshooting
Jika audio tidak berfungsi:
1. Periksa console browser untuk error messages
2. Pastikan path file audio benar
3. Periksa format file audio
4. Pastikan server mendukung streaming audio
