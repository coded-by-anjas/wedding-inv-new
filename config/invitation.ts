/**
 * ==================================================================
 *  KONFIGURASI UNDANGAN — SEMUA teks & foto diatur dari file ini.
 * ==================================================================
 *  Cara pakai singkat:
 *  - Ganti teks di dalam tanda kutip. Pakai "\n" untuk pindah baris.
 *  - Foto: taruh file di /public/images/photos/ lalu ganti path-nya (mis. "/images/photos/prewed-1.jpg").
 *    Usahakan rasio foto mirip foto contoh supaya pas di bingkai.
 *    Peta semua foto (bergambar): docs/PANDUAN-FOTO.md
 *    posisiFoto: x = geser kanan(+)/kiri(-), y = geser bawah(+)/atas(-) dalam % bingkai; zoom 1 = normal, 1.2 = diperbesar 20%.
 *  - Teks yang lebih panjang dari aslinya otomatis dikecilkan sedikit supaya tetap muat di kotaknya.
 *    Tetap usahakan panjangnya mirip teks contoh (lihat catatan "maks ±" di tiap bagian).
 *  - Tanggal (acara.tanggal) otomatis dipakai untuk: countdown, "09.12.2026", "Desember 2026", dan baris kalender.
 *  - Posisi elemen & ornamen ada di lib/layout.json (tidak perlu diubah).
 */

export const undangan = {
  // ───────────────────────── META (judul tab browser & preview link WhatsApp) ─────────────────────────
  meta: {
    judul: "The Wedding of Adinda & Anjas",
    deskripsi: "Undangan pernikahan Adinda & Anjas — Minggu, 10 Januari 2027",
    /** Judul tab untuk link tamu. {nama} diganti nama tamu. */
    judulUntukTamu: "The Wedding of Adinda & Anjas — Untuk {nama}",
    /** Gambar preview saat link dibagikan (pakai foto cover). */
    gambarPreview: "/images/photos/cover.webp",
  },

  // ───────────────────────── TAMU (nama diambil dari URL, mis. /budi-santoso) ─────────────────────────
  tamu: {
    sapaan: "Kepada Yth.",
    subSapaan: "Bapak/Ibu/Saudara/i",
    /** Dipakai di halaman utama "/" (tanpa nama tamu). */
    namaDefault: "Tamu Undangan",
  },

  // ───────────────────────── COVER (halaman pembuka) ─────────────────────────
  cover: {
    judulKecil: "You got mail from",
    tandaDan: "&",
    tombolBuka: "Buka Undangan",
    /** Foto di bingkai oval cover (rasio ±7:8, potret; foto mengisi penuh bingkai, dipotong dari tengah). */
    foto: "/images/photos/cover.webp", // [Foto #1] lihat docs/PANDUAN-FOTO.md
    posisiFoto: { x: 0, y: 0, zoom: 1 }, // geser/zoom foto di bingkai (lihat panduan)
  },

  // ───────────────────────── AYAT (section pembuka) ─────────────────────────
  ayat: {
    arab: "وَمِنْ ءَايَٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ\nأَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا\nوَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِى\nذَٰلِكَ لَءَايَٰتٍ لِّقَوْمٍۢ يَتَفَكَّرُونَ",
    terjemahan: "“Dan di antara tanda-tanda (kebesaran)-Nya\nialah Dia menciptakan pasangan-pasangan\nuntukmu dari jenismu sendiri, agar kamu\ncenderung dan merasa tenteram kepadanya,\ndan Dia menjadikan di antaramu rasa kasih\ndan sayang.”", // maks ± 230 karakter
    sumber: "QS. Ar-Rum: 21",
  },

  // ───────────────────────── KIDS ("These Kids are Getting Married") ─────────────────────────
  kids: {
    judulBaris1: "These Kids",
    judulBaris2: "are Getting Married",
    subjudul: "A LONG TIME AGO...",
    cerita: "Ada dua anak kecil\nyang berjalan di dunianya masing-masing.\nTanpa tahu, suatu hari nanti\njalan mereka akan dipertemukan.", // maks ± 4 baris
    penutup: "And this is where it begins.",
    /** 2 foto masa kecil TERPISAH (rasio ±3:4, potret), masing-masing punya posisiFoto sendiri. */
    kiri: {
      foto: "/images/photos/kids-kiri.webp", // [Foto #2 kiri] bingkai kiri — lihat docs/PANDUAN-FOTO.md
      posisiFoto: { x: 0, y: 0, zoom: 1 }, // geser/zoom foto di bingkai kiri (lihat panduan)
    },
    kanan: {
      foto: "/images/photos/kids-kanan.webp", // [Foto #2 kanan] bingkai kanan — lihat docs/PANDUAN-FOTO.md
      posisiFoto: { x: 0, y: 0, zoom: 1 }, // geser/zoom foto di bingkai kanan (lihat panduan)
    },
  },

  // ───────────────────────── MEMPELAI ─────────────────────────
  mempelai: {
    kalimatUndangan: "Dengan memohon rahmat dan ridha Allah SWT,\nkami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara pernikahan kami.",
    wanita: {
      panggilan: "Adinda", // dipakai di cover
      namaLengkap: "Adinda",
      label: "The Bride",
      // orangTua: "Putri dari Bapak Anthony M.Pd & Ibu Zulaikha M.Hum",
      /** Foto di bingkai oval (rasio ±4:5, potret; foto mengisi penuh bingkai, dipotong dari tengah). */
      foto: "/images/photos/bride.webp", // [Foto #3] lihat docs/PANDUAN-FOTO.md
      posisiFoto: { x: 0, y: 0, zoom: 1 }, // geser/zoom foto di bingkai (lihat panduan)
    },
    pria: {
      panggilan: "Anjas",
      namaLengkap: "Muhammad Arifanjas Rachmattullah",
      label: "The Groom",
      // Di desain asli tertulis "Putri dari" (typo template) → dibenarkan jadi "Putra dari".
      // orangTua: "Putra dari Bapak Ahmad  &\nIbu Wahidah M.Pharm",
      /** Foto di bingkai oval (rasio ±4:5, potret; foto mengisi penuh bingkai, dipotong dari tengah). */
      foto: "/images/photos/groom.webp", // [Foto #4] lihat docs/PANDUAN-FOTO.md
      posisiFoto: { x: 0, y: 0, zoom: 1 }, // geser/zoom foto di bingkai (lihat panduan)
    },
  },

  // ───────────────────────── ACARA (tanggal, timeline, lokasi) ─────────────────────────
  acara: {
    /** Tanggal hari H (format TAHUN-BULAN-TANGGAL). Dipakai untuk countdown, label tanggal, bulan & kalender. */
    tanggal: "2027-01-10",
    /** Jam target countdown (24 jam) & zona waktu (WIB = +07:00, WITA = +08:00, WIT = +09:00). */
    jamCountdown: "10:00",
    zonaWaktu: "+07:00",
    /** Kosongkan ("") = otomatis dari tanggal. Isi kalau mau teks sendiri. */
    labelTanggal: "", // otomatis: "09.12.2026"
    labelBulan: "", // otomatis: "Desember 2026"
    /** Baris kalender 5 hari: otomatis 2 hari sebelum s/d 2 hari sesudah hari H,
     *  dan hari H selalu di tengah (kolom ke-3, yang diberi lingkaran merah).
     *  Mau isi manual? Isi 5 item, item ke-3 harus hari H. Contoh:
     *  [{ hari: "Senin", tanggal: "07" }, ...] */
    kalender: [] as { hari: string; tanggal: string }[],
    namaHari: ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jum'at", "Sabtu"],
    namaBulan: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"],

    judulTimeline: "Timeline",
    akad: { label: "Akad", jam: "10:00 WIB" },
    resepsi: { label: "Resepsi", jam: "12:00 WIB - 15:00 WIB" },

    judulLokasi: "Venue",
    lokasi: {
      nama: "Amanaia Satrio",
      alamat: "Jl. Prof. DR. Satrio No.181, RT.1/RW.6, Karet Semanggi, Kecamatan Setiabudi, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12930", // maks ± 4 baris
      tombolMaps: "Lihat Gmaps",
      linkMaps: "https://share.google/RjqdehedPmjMgT2G3",
    },
  },

  // ───────────────────────── OUR STORY ─────────────────────────
  story: {
    judul: "Our Story",
    /** 4 bab cerita (jumlahnya tetap 4 sesuai desain). */
    bab: [
      { judul: "FIRST MEET", cerita: "Semua berawal dari sebuah pertemuan sederhana.\nBelum ada yang spesial, belum tahu juga akan jadi apa." },
      { judul: "GETTING CLOSER", cerita: "Dari yang awalnya cuma saling kenal,\npelan-pelan jadi sering berbagi cerita.\nSampai akhirnya, ada rasa yang tumbuh dengan sendirinya." },
      { judul: "WE CHOSE EACH OTHER", cerita: "Setelah melewati banyak cerita,\nkami memutuskan untuk melangkah lebih serius.\nBukan karena semuanya selalu mudah,\ntapi karena kami memilih untuk tetap bersama." },
      { judul: "THE NEXT CHAPTER", cerita: "Dan hari ini,\ndua orang yang dulu berjalan sendiri-sendiri\nakhirnya memilih untuk berjalan berdampingan." },
    ],
    penutup: "From \n“hello” \nto \nforever",
    /** Foto berdua, dipakai di 2 liontin hati (rasio ±3:4). */
    foto: "/images/photos/story.webp", // [Foto #5] lihat docs/PANDUAN-FOTO.md
    posisiFoto: { x: 0, y: 0, zoom: 1 }, // geser/zoom foto di bingkai (lihat panduan)
  },

  // ───────────────────────── WEDDING GIFT & KADO FISIK ─────────────────────────
  gift: {
    judul: "Wedding Gift",
    keterangan: "Kehadiran dan doa restu Bapak/Ibu/Saudara/i\nmerupakan kebahagiaan yang sangat berarti bagi kami. Namun, apabila berkenan memberikan tanda kasih, dapat disampaikan cashless melalui:",
    /** 2 rekening (kartu di desain ada 2). Tombol Copy menyalin "nomor". */
    rekening: [
      { bank: "BAC", nomor: "XXXXXXXXXX", atasNama: "Adinda" },
      { bank: "BIS", nomor: "XXXXXXXXXX", atasNama: "Muhammad Arifanjas Rachmattullah" },
    ],
    awalanAtasNama: "a.n",
    tombolCopy: "Copy",
    tombolCopied: "Copied!",
    kado: {
      judul: "Kado Fisik",
      keterangan: "Bagi yang berkenan memberikan tanda kasih berupa kado, dapat dikirimkan ke alamat berikut:",
      alamat: "Jl. Kenangan Manis No. 99\nKel. Rumah Impian, Kec. Sampai Tua\nKab. Happily Ever After\n12345",
      tombolWhatsapp: "Whatsapp kami",
      /** Nomor WA format internasional tanpa "+" / spasi (contoh 6281234567890). */
      nomorWhatsapp: "081229753353",
      pesanWhatsapp: "Halo, saya mau konfirmasi pengiriman kado untuk Adinda & Anjas 🎁",
    },
  },

  // ───────────────────────── RSVP & UCAPAN ─────────────────────────
  rsvp: {
    judul: "Will you be there?",
    keterangan: "Kehadiranmu di hari bahagia kami\ntentu akan menjadi kebahagiaan tersendiri bagi kami. Mohon konfirmasi kehadiran melalui form di bawah ini.",
    form: {
      judul: "You're Invited",
      subjudul: "Dengan penuh sukacita, kami mengundang Anda untuk merayakan hari istimewa kami bersama.",
      labelKehadiran: "Konfirmasi kehadiran",
      hadir: "Hadir",
      tidakHadir: "Tidak Hadir",
      labelNama: "Nama lengkap",
      placeholderNama: "",
      labelUcapan: "Ucapan untuk kami",
      placeholderUcapan: "",
      tombolKirim: "Kirim RSVP",
      pesanSukses: "Terima kasih! RSVP kamu sudah tercatat.",
      pesanNamaKosong: "Mohon isi nama lengkap.",
    },
    daftar: {
      judul: "Daftar RSVP",
      kosong: "Belum ada RSVP. Jadilah yang pertama mengirimkan konfirmasi kehadiran.",
    },
    /** Ucapan contoh yang selalu tampil. Kosongkan jadi [] kalau tidak mau ada contoh.
     *  kehadiran: "hadir" atau "tidak". tanggal: TAHUN-BULAN-TANGGAL. */
    contohUcapan: [
      { nama: "Anin", kehadiran: "hadir", ucapan: "Congrats bestikuu", tanggal: "2026-11-24" },
      { nama: "maca", kehadiran: "hadir", ucapan: "congrats, lovebird🫶🏻", tanggal: "2026-11-17" },
      { nama: "Rafael", kehadiran: "hadir", ucapan: "Officially endgame! 💍✨ Congrats Adinda & Anjas, cheers to your forever love story! 🥂", tanggal: "2026-11-03" },
    ] as { nama: string; kehadiran: "hadir" | "tidak"; ucapan: string; tanggal: string }[],
  },

  // ───────────────────────── GALERI ─────────────────────────
  galeri: {
    /** 4 foto grid 2×2 (rasio ±3:4, potret). */
    foto: [
      "/images/photos/gallery-1.webp", // [Foto #6] lihat docs/PANDUAN-FOTO.md
      "/images/photos/gallery-2.webp", // [Foto #7] lihat docs/PANDUAN-FOTO.md
      "/images/photos/gallery-3.webp", // [Foto #8] lihat docs/PANDUAN-FOTO.md
      "/images/photos/gallery-4.webp", // [Foto #9] lihat docs/PANDUAN-FOTO.md
    ],
    /** Geser/zoom per foto galeri, urutannya sama dengan daftar di atas. */
    posisiFoto: [
      { x: 0, y: 0, zoom: 1 }, // Foto #6
      { x: 0, y: 0, zoom: 1 }, // Foto #7
      { x: 0, y: 0, zoom: 1 }, // Foto #8
      { x: 0, y: 0, zoom: 1 }, // Foto #9
    ],
  },

  // ───────────────────────── COUNTDOWN ─────────────────────────
  countdown: {
    judul: "Counting the Days",
    label: { hari: "Hari", jam: "Jam", menit: "Menit", detik: "Detik" },
  },

  // ───────────────────────── MUSIK ─────────────────────────
  musik: {
    /** Taruh mp3 di /public/music/ lalu isi, mis. "/music/lagu.mp3". Kosong = tombol musik disembunyikan. */
    src: "/music/song.mp3",
    putarSaatBuka: true, // mulai diputar waktu tamu klik tombol buka undangan
    labelPutar: "Putar musik",
    labelMatikan: "Matikan musik",
  },

  // ───────────────────────── FONT ─────────────────────────
  font: {
    /** Font asli dari halaman referensi, disimpan lokal di /public/fonts/. */
    custom: [
      { family: "New Icon Script", src: "/fonts/new-icon-script.woff", weight: "400" },
      { family: "Jimmy Script", src: "/fonts/jimmy-script.woff", weight: "300" },
      { family: "Dreamy", src: "/fonts/dreamy.woff", weight: "400" },
      { family: "Simonetta", src: "/fonts/simonetta.woff", weight: "400" },
      { family: "Lora", src: "/fonts/lora.woff", weight: "400" },
      { family: "Cormorant Garamond", src: "/fonts/cormorant-garamond.woff", weight: "400" },
      { family: "Courier PS", src: "/fonts/courier-ps.woff", weight: "500" },
      { family: "One Little Font", src: "/fonts/one-little-font.woff", weight: "400" },
      { family: "One Little Font", src: "/fonts/one-little-font-bold.woff", weight: "700" },
      { family: "Courier New", src: "/fonts/courier-new.woff", weight: "400" },
      { family: "Snell Roundhand", src: "/fonts/snell-roundhand.woff", weight: "400" },
    ] as { family: string; src: string; weight?: string; style?: string }[],
  },
};

export type Undangan = typeof undangan;
