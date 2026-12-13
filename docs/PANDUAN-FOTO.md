# Panduan Ganti Foto (Peta Foto Undangan)

Semua foto undangan ada di folder `public/images/photos/`, dan semuanya "dipanggil" dari satu file: `config/invitation.ts`.
Di file config, tiap foto ada komentar `// [Foto #N]` — nomornya sama dengan nomor di gambar-gambar di bawah.

Total ada **10 file foto** (slot 2 terdiri dari 2 file: kiri & kanan) + **1 lagu**.

## Peta cepat (seluruh halaman)

<img src="foto/00-ringkasan.jpg" alt="Ringkasan semua foto" width="300">

| No | Muncul di | File | Kunci di config | Rasio | Ukuran min. |
|---|---|---|---|---|---|
| 1 | Cover (bingkai perak) | `cover.webp` | `cover.foto` | ±7:8 potret | 1000 × 1150 |
| 2 kiri | "These Kids" bingkai kiri | `kids-kiri.webp` | `kids.kiri.foto` | 3:4 potret | 600 × 800 |
| 2 kanan | "These Kids" bingkai kanan | `kids-kanan.webp` | `kids.kanan.foto` | 3:4 potret | 600 × 800 |
| 3 | Bingkai oval mempelai wanita | `bride.webp` | `mempelai.wanita.foto` | 4:5 potret | 480 × 600 |
| 4 | Bingkai oval mempelai pria | `groom.webp` | `mempelai.pria.foto` | 4:5 potret | 480 × 600 |
| 5 | "Our Story" (2 liontin hati) | `story.webp` | `story.foto` | 3:4 potret | 800 × 1067 |
| 6 | Galeri kiri atas | `gallery-1.webp` | `galeri.foto` baris ke-1 | 3:4 potret | 700 × 933 |
| 7 | Galeri kanan atas | `gallery-2.webp` | `galeri.foto` baris ke-2 | 3:4 potret | 700 × 933 |
| 8 | Galeri kiri bawah | `gallery-3.webp` | `galeri.foto` baris ke-3 | 3:4 potret | 700 × 933 |
| 9 | Galeri kanan bawah | `gallery-4.webp` | `galeri.foto` baris ke-4 | 3:4 potret | 700 × 933 |
| ♪ | Tombol musik (pojok kanan bawah) | `public/music/song.mp3` | `musik.src` | – | – |

> Semua file foto ada di `public/images/photos/`. Contoh: foto #1 = `public/images/photos/cover.webp`.

---

## Cara ganti foto (pilih salah satu)

**Cara A — paling gampang: timpa file dengan nama yang sama**
1. Siapkan foto baru, potong ke rasio yang ada di tabel (lihat tips di bawah), simpan sebagai **.webp** (atau .jpg).
2. Kasih nama **persis sama** dengan file lama, misal `cover.webp`.
3. Taruh di `public/images/photos/`, timpa file lama. Selesai, config tidak perlu diubah.

**Cara B — pakai nama file baru**
1. Taruh file baru di `public/images/photos/`, misal `foto-cover-baru.jpg`.
2. Buka `config/invitation.ts`, cari `[Foto #1]`, ganti path-nya:
   ```ts
   foto: "/images/photos/foto-cover-baru.jpg", // [Foto #1] lihat docs/PANDUAN-FOTO.md
   ```
3. Path selalu diawali `/images/photos/...` (tanpa kata `public`).

Setelah ganti: commit & push → Vercel otomatis deploy ulang. Kalau di browser masih foto lama, refresh paksa (Ctrl+Shift+R) — browser kadang menyimpan foto lama.

---

## Detail per foto

### 1 · Cover — `cover.webp`
<img src="foto/01-cover.jpg" alt="Foto 1 cover" width="320">

- Kunci config: `cover.foto` (+ `cover.posisiFoto`). Foto ini juga dipakai sebagai gambar preview kalau link dibagikan di WhatsApp (`meta.gambarPreview`).
- Rasio **±7:8 potret** (4:5 juga oke), min. 1000 × 1150 px. Foto mengisi penuh bingkai oval (dipotong rapi dari tengah).
- Bingkainya oval: **wajah berdua di tengah, agak ke atas** (sekitar 1/3 dari atas). Sisakan ruang di pinggir karena tepi foto ketutup bingkai.

### 2 · These Kids — `kids-kiri.webp` dan `kids-kanan.webp`
<img src="foto/02-kids.jpg" alt="Foto 2 kids kiri dan kanan" width="360">

- Slot 2 sekarang pakai **2 file terpisah**:
  - **Bingkai kiri** → `kids-kiri.webp`, kunci config `kids.kiri.foto` (+ `kids.kiri.posisiFoto`). Cari `[Foto #2 kiri]` di config.
  - **Bingkai kanan** → `kids-kanan.webp`, kunci config `kids.kanan.foto` (+ `kids.kanan.posisiFoto`). Cari `[Foto #2 kanan]` di config.
- Tiap foto rasio **3:4 potret** (min. 600 × 800), satu anak per foto, wajah di tengah agak ke atas.
- Mau tukar kiri ↔ kanan? Cukup tukar path di config, atau tukar nama filenya.

### 3 & 4 · Mempelai — `bride.webp` dan `groom.webp`
<img src="foto/03-mempelai.jpg" alt="Foto 3 dan 4 mempelai" width="340">

- Kunci config: `mempelai.wanita.foto` (#3) dan `mempelai.pria.foto` (#4), masing-masing ada `posisiFoto`.
- Rasio **4:5 potret**, min. 480 × 600 px. Foto sendiri (solo), dari dada ke atas. Foto mengisi penuh bingkai oval (dipotong rapi dari tengah).
- Bingkainya oval kecil: **wajah di tengah dan cukup besar**. Untuk #4 (pria), lubang oval sedikit ke kanan, jadi wajah sedikit ke kanan dari tengah lebih pas — atau atur pakai `posisiFoto`.

### 5 · Our Story — `story.webp`
<img src="foto/04-story.jpg" alt="Foto 5 story" width="420">

- Kunci config: `story.foto` (+ `story.posisiFoto`).
- Rasio **3:4**, min. 800 × 1067 px. **Satu foto berdua** yang muncul di **2 liontin hati**: hati kiri menampilkan bagian kiri foto, hati kanan bagian kanan foto.
- Paling bagus: selfie/foto dekat berdua berdampingan, **wajah wanita di kiri, pria di kanan**, wajah agak di tengah-atas.

### 6–9 · Galeri — `gallery-1.webp` s/d `gallery-4.webp`
<img src="foto/05-galeri.jpg" alt="Foto 6-9 galeri" width="360">

- Kunci config: `galeri.foto` (daftar 4 baris, urutan = #6, #7, #8, #9) dan `galeri.posisiFoto` (4 baris, urutan sama).
- Rasio **3:4 potret**, min. 700 × 933 px. Bebas: foto prewed, candid, hitam-putih biar variatif. Hindari 2 foto yang mirip banget.

### ♪ · Tombol musik
<img src="foto/06-musik.jpg" alt="Tombol musik" width="300">

Lihat bagian **Ganti lagu** di bawah.

---

## Geser / zoom foto tanpa edit ulang (`posisiFoto`)

Kalau wajah kepotong atau kurang pas di bingkai, tidak perlu crop ulang. Di config, di bawah tiap `foto` ada:

```ts
posisiFoto: { x: 0, y: 0, zoom: 1 },
```

- `x` = geser ke **kanan** (angka plus) atau **kiri** (angka minus), dalam **% lebar bingkai**. Contoh `x: 10` = geser kanan 10%.
- `y` = geser ke **bawah** (plus) atau **atas** (minus), dalam % tinggi bingkai.
- `zoom` = perbesar. `1` = normal, `1.2` = 20% lebih besar. Jangan di bawah 1 (nanti ada bagian kosong di bingkai).
- Coba-coba pakai angka kecil dulu (5–15). Kalau digeser, biasanya perlu `zoom` sedikit (mis. 1.1–1.2) supaya pinggir bingkai tetap penuh.

Contoh: wajah mempelai pria kekecilan & terlalu ke kiri →
```ts
posisiFoto: { x: 8, y: 0, zoom: 1.25 },
```

Untuk galeri, `posisiFoto` berupa daftar 4 baris — baris ke-1 untuk Foto #6, dst.

> Foto yang rasionya beda dari tabel tetap aman (tidak gepeng) — otomatis dipotong rapi dari tengah. Tapi hasil paling bagus tetap kalau rasionya sesuai.

---

## Konversi HEIC/JPG ke WebP & bikin file kecil

Foto dari HP biasanya 3–8 MB — terlalu berat buat undangan. Targetnya **tiap foto < 200 KB**, total semua foto < 3 MB.

1. **Foto iPhone (.HEIC)**: ubah dulu ke JPG. Cara gampang: kirim ke diri sendiri lewat WhatsApp/Telegram (otomatis jadi JPG), atau pakai situs konverter HEIC→JPG. Bisa juga di iPhone: *Settings → Camera → Formats → Most Compatible* untuk foto berikutnya.
2. **Crop** ke rasio di tabel (pakai editor foto di HP, Canva, atau Photopea).
3. Buka **https://squoosh.app** → drag foto → di kanan pilih **WebP**, **Quality 70–80** → centang **Resize**, isi lebar **1000** (cover/kids/story) atau **700** (mempelai/galeri) → **Download**.
4. Ganti nama sesuai tabel, taruh di `public/images/photos/`.

Tips: kalau orientasi foto miring/terbalik setelah konversi, putar dulu di editor foto lalu simpan ulang sebelum masuk squoosh.

---

## Ganti lagu

- File lagu: `public/music/song.mp3`, dipanggil dari `musik.src` di config.
- **Cara A**: timpa `song.mp3` dengan lagu baru (nama sama).
- **Cara B**: taruh file baru, misal `public/music/lagu-kita.mp3`, lalu di config: `src: "/music/lagu-kita.mp3"`.
- Usahakan **mp3 128 kbps, < 3 MB** (potong 2–3 menit cukup). Kompres bisa pakai situs "mp3 compressor" / Audacity (Export → MP3 → 128 kbps).
- `putarSaatBuka: true` = musik mulai saat tamu klik "Buka Undangan".
- Mau tanpa musik? Isi `src: ""` → tombol musik otomatis hilang.

---

## Cek sebelum publish

- Jalankan `pnpm dev`, buka http://localhost:3000, klik "Buka Undangan", cek semua bingkai.
- Pastikan nama file & path di config sama persis (huruf besar/kecil berpengaruh di Vercel: `Cover.webp` ≠ `cover.webp`).
