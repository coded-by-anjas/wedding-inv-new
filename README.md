# Undangan Nikah Digital (Next.js)

Recreate dari undangan matchzipp "Nashwa & Rifqi" (page-2). Dibuat pakai Next.js 16 (App Router) + TypeScript. Bisa dipakai ulang sebagai base: **semua teks & foto diatur dari satu file, `config/invitation.ts`.**

## Jalankan lokal
Butuh **Node 20.9+** (cek: `node -v`; kalau pakai nvm: `nvm use 20`).
```bash
pnpm install
pnpm dev        # buka http://localhost:3000
pnpm build      # cek build produksi
```

## Edit isi undangan → `config/invitation.ts`
Semua dikelompokkan per section, tiap kunci ada komentarnya:

| Grup | Isi |
|---|---|
| `meta` | Judul tab browser, deskripsi, judul untuk link tamu (`{nama}`), gambar preview saat link dibagikan |
| `tamu` | "Kepada Yth.", "Bapak/Ibu/Saudara/i", nama default untuk halaman `/` |
| `cover` | "You got mail from", "&", tombol "Buka Undangan", foto bingkai cover |
| `ayat` | Ayat Arab, terjemahan, sumber (QS. Ar-Rum: 21) |
| `kids` | "These Kids / are Getting Married", "A LONG TIME AGO...", ceritanya, penutup, 2 foto anak (kiri & kanan) |
| `mempelai` | Kalimat undangan, lalu `wanita` & `pria`: panggilan (dipakai di cover), nama lengkap, label "The Bride/The Groom", orang tua, foto |
| `acara` | **`tanggal`** hari H, jam & zona waktu countdown, label tanggal/bulan (otomatis), kalender (otomatis), timeline Akad/Resepsi, judul & detail lokasi, tombol & link Google Maps |
| `story` | Judul "Our Story", 4 bab (judul + cerita), penutup "From hello to forever", foto liontin hati |
| `gift` | Judul & keterangan, 2 rekening (bank, nomor, atas nama), awalan "a.n", tombol "Copy"/"Copied!", kado fisik (judul, keterangan, alamat, tombol & nomor & pesan WhatsApp) |
| `rsvp` | Judul & keterangan section, semua label/placeholder/pesan form, judul daftar, teks kosong, ucapan contoh |
| `galeri` | 4 foto grid 2×2 |
| `countdown` | "Counting the Days" & label Hari/Jam/Menit/Detik |
| `musik` | File musik, putar saat buka, label tombol |
| `font` | Daftar file font berlisensi (opsional) |

### Tanggal otomatis
Cukup ganti `acara.tanggal` (format `TAHUN-BULAN-TANGGAL`, mis. `"2027-03-14"`). Otomatis ikut berubah:
- countdown (target = `tanggal` + `jamCountdown` + `zonaWaktu`)
- label "09.12.2026" (`labelTanggal`) dan "Desember 2026" (`labelBulan`). Isi manual kalau mau teks lain, kosongkan `""` untuk otomatis.
- baris kalender 5 hari: 2 hari sebelum s/d 2 hari sesudah hari H. **Hari H selalu di kolom tengah (ke-3)**, yang diberi lingkaran merah. Mau isi manual? Isi `acara.kalender` dengan 5 item, item ke-3 harus hari H.

### Foto
> 📸 **Peta lengkap semua foto (bergambar) + cara ganti, geser/zoom & ganti lagu: [docs/PANDUAN-FOTO.md](docs/PANDUAN-FOTO.md)**

Taruh foto di `public/images/photos/` lalu ganti path-nya di config (`cover.foto`, `kids.kiri.foto`, `kids.kanan.foto`, `mempelai.wanita.foto`, `mempelai.pria.foto`, `story.foto`, `galeri.foto[0..3]`). Format jpg/png/webp bisa. Usahakan rasionya mirip foto contoh (ada catatan rasio di config). Supaya ringan, kecilkan dulu ke lebar ±1000 px.
- Tiap foto punya `posisiFoto: { x, y, zoom }` untuk geser/zoom foto di bingkai tanpa crop ulang.
- `kids.kiri.foto` & `kids.kanan.foto` = **dua** foto masa kecil terpisah (rasio ±3:4): satu untuk bingkai kiri, satu untuk bingkai kanan. Masing-masing punya `posisiFoto` sendiri.

### Panjang teks
Teks yang lebih panjang dari contoh **otomatis dikecilkan** (sampai 55%) supaya tetap muat di kotaknya. Tetap usahakan panjangnya mirip contoh; di config ada catatan "maks ±" untuk teks yang paling sensitif. Nama tamu yang panjang juga otomatis dikecilkan.

### Ornamen & posisi
Posisi elemen dan ornamen (bunga, renda, bingkai) ada di `lib/layout.json`, hasil konversi dari desain asli (kanvas lebar 1366 unit). Biasanya tidak perlu diubah.

## Link per tamu
Nama tamu diambil dari URL lalu ditampilkan di cover ("Kepada Yth. ..."):

| URL | Tampil |
|---|---|
| `/` | Tamu Undangan (`tamu.namaDefault`) |
| `/budi-santoso` | Budi Santoso |
| `/Budi%20Santoso` | Budi Santoso |
| `/bapak-andi-dan-keluarga` | Bapak Andi Dan Keluarga |
| `/?to=Siti+Aminah` | Siti Aminah |

Contoh setelah deploy: `https://nama-project.vercel.app/budi-santoso`

## RSVP & ucapan
Tidak pakai backend/database. RSVP disimpan di **localStorage** browser masing-masing tamu, jadi tamu hanya melihat ucapan contoh (`rsvp.contohUcapan`) dan ucapannya sendiri. Kalau mau semua tamu bisa saling lihat ucapan atau rekap RSVP terkumpul, perlu backend (mis. Google Sheets + Apps Script, Supabase, Firebase) yang dihubungkan di `components/embeds/Rsvp.tsx`.

## Musik
Taruh mp3 di `public/music/` lalu isi `musik.src` (mis. `"/music/lagu.mp3"`). Kalau kosong, tombol musik disembunyikan. Musik mulai diputar waktu tamu klik "Buka Undangan".

## Font
Desain asli memakai font Canva berbayar (New Icon Script, Jimmy Script, Dreamy, Courier PS, One Little Font, Snell Roundhand, Canva Sans). Default-nya diganti font Google gratis yang mirip. Kalau punya file lisensinya, taruh di `public/fonts/` lalu daftarkan di `font.custom`:
```ts
custom: [{ family: "New Icon Script", src: "/fonts/NewIconScript.woff" }],
```

## Deploy ke Vercel
1. Commit & push project ke GitHub.
2. Buka https://vercel.com/new, import repo-nya. Framework otomatis "Next.js"; pnpm terdeteksi dari `packageManager`, dan Node 20+ dari `engines` di package.json.
3. Klik **Deploy**. Tidak perlu environment variable.
4. Atau lewat CLI: `pnpm dlx vercel` lalu `pnpm dlx vercel --prod`.
