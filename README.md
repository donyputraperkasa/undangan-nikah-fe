# Undangan Nikah Digital (Multi-Slug)

Frontend undangan pernikahan & acara digital berbasis Next.js. Aplikasi ini menggunakan **1 desain utama yang sama**, namun seluruh tulisan dan isiannya (judul acara, nama, kutipan/ayat, hari, tanggal, jam, lokasi, dan Google Maps) dapat disesuaikan atau ditambah untuk banyak pasangan/acara melalui **1 file data terpusat**: [`data/invitations.ts`](data/invitations.ts).

---

## 1. Cara Menjalankan Aplikasi

```bash
npm install
npm run dev
```

Buka di browser:
- Halaman utama (default `nugroho-agata`): `http://localhost:3000`
- Halaman berdasarkan `slug` pasangan: `http://localhost:3000/nugroho-agata?to=Nama+Tamu`
- Alat Kirim Undangan WhatsApp: `http://localhost:3000/hay-apin-mochi`
- Dashboard Rekap Ucapan & RSVP: `http://localhost:3000/hay-apin-mochi/dashboard`

---

## 2. Cara Mengedit Tulisan atau Menambahkan Acara/Pasangan Baru

Anda **tidak perlu membuat folder project baru** atau mengedit file komponen di `components/sections/`. Cukup buka **1 file saja**:

> **[`data/invitations.ts`](data/invitations.ts)**

### A. Mengubah Tulisan Acara yang Sudah Ada
Di dalam `data/invitations.ts`, ubah nilai teks pada bagian yang diinginkan:
- **`coverTitle`**: Judul paling atas di sampul (contoh: `"Undangan Pernikahan"`, `"Syukuran Ngunduh Mantu"`, `"Undangan Resepsi"`).
- **`primaryName` & `secondaryName`**: Nama panggilan di dalam karangan bunga pada halaman sampul.
- **`inviteGreeting`**: Kalimat sapaan di atas kartu nama tamu (contoh: `"Turut Mengundang Bapak/Ibu/Saudara/i"`).
- **`openButtonLabel`**: Tulisan tombol buka (contoh: `"Buka Undangan"`).
- **`shortDate` & `fullDateLabel`**: Tanggal singkat (`"27.11.2026"`) dan hari/tanggal lengkap (`"Jumat, 27 November 2026"`).
- **`targetDateIso`**: Tanggal & jam patokan hitung mundur dalam format ISO WIB (`"2026-11-27T10:00:00+07:00"`).
- **`calendarUrl`**: Link tombol *Simpan ke Google Calendar*.
- **`quote`**:
  - `mainQuote`: Kalimat kutipan utama.
  - `subQuote`: Kalimat pengantar di bawah kutipan.
  - `verseText` & `verseSource`: Kutipan ayat/doa beserta sumbernya.
- **`couple`**:
  - `subtitle` & `title`: Judul seksi profil mempelai/penyelenggara.
  - `firstPerson` & `secondPerson`: `roleLabel` (misal `"Mempelai Wanita"`), `nickName`, `fullName`, `parentsText` (nama orang tua), dan `address` (kota/alamat).
- **`eventSection`**:
  - `subtitle`, `title`, `description`: Judul dan pengantar bagian Rangkaian Acara.
  - `events`: Daftar kartu acara (bisa diisi **1 acara** saja atau **2 acara** seperti Pemberkatan/Akad & Resepsi). Setiap item berisi `badge`, `dateLabel`, `timeLines`, `venueName`, `venueCity`, dan `mapsUrl`. Daftar lokasi ini juga otomatis ditampilkan pada bagian **Petunjuk Lokasi**.
- **`mapSection`**:
  - `qrImage`: Path gambar QR lokasi di folder `public/images/` (default `"/images/scan-alamat.png"`).
  - `embedMapUrl`: URL *Embed a map* Google Maps (`/maps/embed?...`). Jika Anda menempelkan URL Google Maps biasa (`/maps/place/...`), aplikasi akan otomatis mengonversinya agar bisa tampil di peta.
- **`closing`**:
  - `subtitle`, `title`, `message`, `signatureLabel`, dan `coupleSignature` (nama tanda tangan di bagian paling bawah serta placeholder form ucapan).
- **`wishesSince`** *(opsional)*: Tanggal batas mulai tampilnya ucapan (format ISO, misalnya `"2026-12-07T00:00:00+07:00"`), agar ucapan lama dari acara sebelumnya tidak ikut tampil di slug baru.

---

### B. Menambahkan Pasangan / Acara Baru (Slug Baru)
Untuk menambahkan pasangan/acara baru tanpa menghapus data `nugroho-agata`:

1. Buka [`data/invitations.ts`](data/invitations.ts).
2. Duplikat (copy-paste) objek data `nugrohoAgataContent` menjadi variabel baru (misalnya `budiSitiContent`), lalu ubah isiannya.
3. Daftarkan slug barunya di dalam `invitationsBySlug`:

```ts
export const invitationsBySlug: Record<string, InvitationContent> = {
    "nugroho-agata": nugrohoAgataContent,
    "nugroho-agatha": { ...nugrohoAgataContent, slug: "nugroho-agatha" },
    "budi-siti": budiSitiContent, // <-- Tambahkan slug baru di sini
};
```

4. Sekarang undangan baru tersebut langsung bisa diakses di:
   - `https://domain-anda.com/budi-siti?to=Bapak+Ahmad`

---

## 3. Cara Mengirim Undangan Lewat WhatsApp

1. Buka `/hay-apin-mochi`.
2. Isi **Slug undangan** sesuai yang didaftarkan di `data/invitations.ts` (contoh: `nugroho-agata` atau `budi-siti`).
3. Isi **Nama tamu** (contoh: `Bapak Budi & Keluarga`).
4. Isi **Nomor WhatsApp** (contoh: `081234567890`, otomatis diubah ke format `62`).
5. Klik **Preview** untuk mengecek tampilan undangan, atau klik **Kirim lewat WhatsApp**.

---

## 4. Konfigurasi Backend & Catatan Database (RSVP & Ucapan)

Alamat backend diatur pada file `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://undangan-nikah-be-production.up.railway.app
```

### Apakah Data RSVP & Ucapan di Backend Akan Tercampur Jika Ada Acara Baru?
- **Kondisi Backend Saat Ini**: Endpoint `/rsvp` dan `/wishes` pada backend saat ini menyimpan semua data ke satu tabel yang sama tanpa pemisah `slug`. Artinya, jika Anda menjalankan **2 acara berbeda di waktu yang bersamaan** menggunakan 1 URL backend yang sama, daftar ucapan dan RSVP keduanya **akan tercampur**.
- **Solusi**:
  1. **Jika acara dipakai bergantian (satu per satu)**:
     - **Download Data Dulu**: Buka halaman Dashboard (`/hay-apin-mochi/dashboard`), lalu klik tombol **Download CSV (Ucapan)** dan pindah ke tab **Daftar RSVP** lalu klik **Download CSV (RSVP)**. File `.csv` yang terunduh bisa langsung dibuka di Microsoft Excel atau Google Sheets sebagai arsip untuk klien.
     - **Menghapus Data Lama di Railway**:
       1. Masuk ke dashboard [Railway](https://railway.app) dan buka project backend Anda.
       2. Klik service **Database (PostgreSQL)**.
       3. Buka tab **Data** (atau **Query**).
       4. Pilih tabel `RSVP` dan `Wish`, lalu hapus baris datanya (atau jalankan query `TRUNCATE TABLE "RSVP", "Wish";` untuk mengosongkan seluruh tabel sekaligus).
  2. **Jika ingin banyak acara aktif bersamaan**: Tambahkan kolom `slug` pada tabel `rsvp` dan `wishes` di repo backend (`undangan-nikah-be`), lalu filter query berdasarkan parameter `?slug=...`.
