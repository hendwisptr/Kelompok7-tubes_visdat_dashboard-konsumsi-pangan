# Dashboard Pola Pengeluaran Pangan Jawa Tengah (2018–2026)

> Visualisasi data interaktif rata-rata pengeluaran pangan per kapita seminggu di Provinsi Jawa Tengah periode 2018–2026 menurut 14 komoditas, wilayah (Perkotaan & Perdesaan), dan golongan pengeluaran berdasarkan data resmi BPS Provinsi Jawa Tengah.

🌐 **Demo:** https://konsumsi-pangan.vercel.app/

## Isi Dashboard
- **Chart 1 (Line Chart):** Tren Pengeluaran Pangan Perkotaan vs Perdesaan (2018–2026)
- **Chart 2 (Horizontal Bar Chart):** Ranking Pengeluaran 14 Komoditas Pangan
- **Chart 3 (Doughnut Chart):** Proporsi Pengeluaran Komoditas Utama
- **Chart 4 (Scatter Plot):** Hubungan Pengeluaran Perdesaan vs Perkotaan
- **Chart 5 (Stacked Bar Chart):** Komposisi Pengeluaran Komoditas per Tahun
- **Chart 6 (Mixed Bar & Line Chart):** Total Pengeluaran dan Laju Pertumbuhan
- **Ringkasan & Verifikasi:** 3 Kartu KPI dan Tabel Verifikasi 14 Komoditas Pangan (6 kolom, *sortable*)
- **Fitur interaktif:** *Tooltip* nilai Rupiah & persen, 3 *dropdown* filter (Wilayah, Golongan Pengeluaran, Tahun) + *Reset Filter*, *toggle* dataset pada *legend*, *sorting* kolom tabel, *Mode Gelap/Terang*, *sidebar collapsible* / *mobile drawer*, serta Unduh CSV (`data-konsumsi-pangan-jateng.csv`)
- **Animasi:** Animasi *entrance* Chart.js (`easeOutQuart`) dan *count-up* angka KPI menggunakan `requestAnimationFrame` (mendukung `prefers-reduced-motion`)

## Sumber Data
- **Nama dataset:** Rata-rata Konsumsi dan Pengeluaran Per Kapita Seminggu Menurut Komoditi Makanan dan Golongan Pengeluaran per Kapita Seminggu di Provinsi Jawa Tengah (2018–2026)
- **URL sumber resmi (BPS Jawa Tengah):** https://www.bps.go.id/id/statistics-table/1/MjE2NyMx/rata-rata-konsumsi-dan-pengeluaran-perkapita-seminggu-menurut-komoditi-makanan-dan-golongan-pengeluaran-per-kapita-seminggu-di-provinsi-jawa-tengah--2018-2026.html
- **Repositori dataset hasil *preprocessing*:** https://github.com/slmfeli/tubes-visdat
  - `pengeluaran_14_kategori_tidy.csv` — 1.910 baris data rincian komoditas
  - `total_makanan_tidy.csv` — 140 baris data agregat `TOTAL MAKANAN` (mencegah *double counting*)
- **Notebook *cleaning & export* (Google Colab):** https://colab.research.google.com/drive/1odjN5J2dAsrKaKmOKl80YJpUMDQJyE8U?usp=sharing

## Cara Jalankan di Lokal
```bash
# Jalur A (static):
Buka file dashboard-konsumsi-pangan/index.html langsung di browser
(atau klik kanan -> Open with Live Server di VS Code)
