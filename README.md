# Dashboard Pola Pengeluaran Pangan Jawa Tengah (2018–2026)

> Visualisasi interaktif rata-rata pengeluaran pangan per kapita seminggu menurut 14 komoditas makanan, wilayah tempat tinggal (Perkotaan vs Perdesaan), dan golongan pengeluaran di Provinsi Jawa Tengah periode 2018–2026 berdasarkan data resmi BPS Jawa Tengah.

Demo: https://konsumsi-pangan.vercel.app/

link github : https://github.com/hendwisptr/Kelompok7-tubes_visdat_dashboard-konsumsi-pangan.git

link PPT : https://www.canva.com/design/DAHfd8_9GvI/HU-HR4lEYIIuuuzTQFP3bQ/edit

## Isi Dashboard
- **Chart 1: Tren Pengeluaran Pangan Perkotaan vs Perdesaan (Line Chart)** - Perbandingan rata-rata total pengeluaran makanan (`Rp/kapita/minggu`) antara wilayah Perkotaan dan Perdesaan (tampil **per tahun 2018-2026** untuk rentang multi-tahun, dan otomatis beralih ke **profil lintas kelas golongan pengeluaran** saat dipilih 1 tahun spesifik).
- **Chart 2: Ranking Pengeluaran 14 Komoditas Pangan (Horizontal Bar Chart)** - Urutan rata-rata pengeluaran per kapita seminggu seluruh 14 kategori komoditas dari tertinggi hingga terendah.
- **Chart 3: Proporsi Pengeluaran Komoditas Utama (Doughnut Chart)** - Maksimal 5 irisan (4 komoditas terbesar + gabungan `Lainnya (10 komoditas)`), dilengkapi ringkasan total Rupiah di tengah lubang cincin dan daftar legenda persentase interaktif di sisi kanan.
- **Chart 4: Hubungan Pengeluaran Perdesaan vs Perkotaan (Scatter Plot)** - Sebaran pengeluaran tiap komoditas di Perdesaan (sumbu X) terhadap Perkotaan (sumbu Y) yang dikelompokkan dalam 4 rumpun pangan.
- **Chart 5: Komposisi Pengeluaran Komoditas (Stacked Bar Chart)** - Susunan kontribusi 4 komoditas terbesar dan gabungan komoditas lainnya per tahun (otomatis beralih ke komposisi per **golongan pengeluaran** saat dipilih 1 tahun spesifik).
- **Chart 6: Total Pengeluaran dan Laju Pertumbuhan / Porsi Makanan Jadi (Mixed Bar & Line Chart)** - Perbandingan total pengeluaran pangan (batang, sumbu kiri) dengan laju pertumbuhan tahunan YoY `%` pada mode multi-tahun, atau porsi *Makanan & Minuman Jadi* (`%`) lintas golongan pengeluaran pada mode 1 tahun.
- **Ringkasan KPI & Tabel Verifikasi** - 3 kartu statistik utama (*Rata-rata Total Pangan*, *Komoditas Pengeluaran Tertinggi*, *Perbandingan Wilayah*) serta tabel verifikasi 14 komoditas dengan fitur pengurutan kolom.
- **Fitur interaktif:**
  - Tooltip kustom berformat Rupiah & persentase di seluruh grafik.
  - 3 Dropdown Filter (**Filter Wilayah**, **Golongan Pengeluaran**, dan **Filter Tahun** dengan peralihan otomatis mode multi-tahun ↔ profil golongan 1 tahun) + tombol **Reset Filter**.
  - Toggle visibilitas dataset melalui legend Chart.js maupun daftar legenda interaktif pada Doughnut Chart.
  - Pengurutan (*sorting*) naik/turun pada seluruh kolom Tabel Verifikasi 14 Komoditas.
  - Pengalih **Mode Gelap / Mode Terang** (*Dark/Light Mode*), sidebar *collapsible* / *mobile drawer*, dan tombol **Unduh CSV** (`data-konsumsi-pangan-jateng.csv`).
- **Animasi:**
  - Animasi *entrance* dan transisi update bawaan Chart.js (`easeOutQuart`).
  - Animasi *count-up* nilai Rupiah pada kartu KPI menggunakan `requestAnimationFrame` (mendukung preferensi `prefers-reduced-motion`).

## Sumber Data
- **Nama dataset:** Rata-rata Konsumsi dan Pengeluaran Per Kapita Seminggu Menurut Komoditi Makanan dan Golongan Pengeluaran per Kapita Seminggu di Provinsi Jawa Tengah (2018–2026)
- **URL sumber:** https://www.bps.go.id/id/statistics-table/1/MjE2NyMx/rata-rata-konsumsi-dan-pengeluaran-perkapita-seminggu-menurut-komoditi-makanan-dan-golongan-pengeluaran-per-kapita-seminggu-di-provinsi-jawa-tengah--2018-2026.html
- **Detail pra-pemrosesan:**
  - Dataset bersih dipisahkan menjadi `pengeluaran_14_kategori_tidy.csv` (**1.910 baris** rincian komoditas) dan `total_makanan_tidy.csv` (**140 baris** nilai agregat `TOTAL MAKANAN`) untuk mencegah *double counting*, lalu dikemas ke `data/konsumsi_pangan_data.js`.

## Cara Jalankan di Lokal

```bash
# Jalur A (static — tanpa instalasi / tanpa build step):
# 1. Buka file index.html langsung di browser (Chrome / Edge / Firefox), ATAU
# 2. Gunakan ekstensi "Live Server" di VS Code -> klik kanan index.html -> "Open with Live Server"
```

### Struktur Folder Proyek
```text
dashboard-konsumsi-pangan/
├── index.html                           # Halaman utama dashboard
├── style.css                            # Styling, layout grid responsif, & tema terang/gelap
├── app.js                               # Logika 6 Chart.js, filter dinamis, & count-up KPI
├── README.md                            # Dokumentasi proyek
└── data/                                # Dataset bersih hasil pra-pemrosesan
    ├── konsumsi_pangan_data.js          # Variabel JS untuk dimuat langsung oleh index.html
    ├── pengeluaran_14_kategori_tidy.csv # 1.910 baris rincian 14 komoditas
    └── total_makanan_tidy.csv           # 140 baris total pengeluaran makanan
```

## Teknologi
- **Chart.js v4** via CDN (visualisasi grafik interaktif)
- **HTML5 + CSS3 + Vanilla JavaScript** (antarmuka web statis responsif tanpa framework)
- **Python & Pandas (Jupyter Notebook)** (pra-pemrosesan dan pembersihan dataset BPS)
- **Vercel** (platform deployment publik)

## Anggota
- Adithana Dharma Putra (2311102207)
- Ervan Hapiz           (2311102206)
- Tri Panji Utomo       (2311102213)
- Felita Salma Desmonda (2311102216)
- Hendwi Saputra        (2311102218)
