# DESIGN.md: Design System, Wireframe & Styling Blueprint (Anggota 3)

Dokumen ini adalah spesifikasi desain antarmuka, wireframe, design system, komponen UI, dan arsitektur `style.css` untuk peran **Anggota 3 (Adit: UI/UX Designer & Styling)** pada **Proyek Akhir CAK4XBB3 Visualisasi Data** (Fakultas Informatika, Telkom University). Karena Anggota 1 belum mengunci dataset nyata akhir, dokumen ini menyediakan gaya visual dan wadah siap pakai untuk **semua tipe chart Chart.js** sambil mempertahankan placeholder jujur (`[REAL DATA]`, `[KATEGORI A]`, `[PERIODE]`) sesuai aturan antislop (R-17, R-23, R-38) serta larangan data fiktif pada Pedoman Bagian 7.

---

## 1. Design Read dan Liveliness Dials (Antislop Part 3)

Reading this as: analytical data visualization dashboard system for students, lecturers, and demo evaluators inspecting real structured open datasets across desktop, tablet, and mobile browsers, in a calm Lab Ledger technical-monograph style, dial **ENERGY 1 / RHYTHM 2 / MOTION 1**.

- **ENERGY 1 (Calm):** Keterbacaan data, kontras teks dan tinta grafik, serta pemisahan permukaan memimpin antarmuka. Tidak ada gradien dekoratif, tidak ada efek glow, tidak ada glassmorphism menyeluruh, dan tidak ada pola grid latar di luar kanvas chart.
- **RHYTHM 2 (Balanced with deliberate breaks):** Komposisi berbasis shell aplikasi terstruktur (Sidebar navigasi yang dapat diciutkan + Navbar atas), lalu area kerja utama dengan ritme bervariasi: Filter Bar inline -> Baris Stat Cards berhierarki (1 kartu sorotan utama + 2 kartu standar, bukan 4 kartu kembar) dipasangkan dengan Panel Informasi Dataset -> Grid 2 kolom untuk blueprint Chart.js -> Tabel Verifikasi Full-Width -> Footer Atribusi Sumber wajib.
- **MOTION 1 (Functional only):** Micro-interaction terbatas pada transisi hover/active tombol dan item sidebar (`140ms`), transisi ciutkan sidebar (`200ms`), animasi CSS fade-in bertahap saat halaman dibuka (`@keyframes panelReveal 320ms`, memenuhi syarat Bagian 2D Proyek Akhir), serta animasi entrance Chart.js. Seluruh animasi berhenti otomatis saat `prefers-reduced-motion: reduce`.

### Identity Motif dan Levers
- **One focal point per screen:** Pada viewport awal desktop, baris Stat Card utama dan Chart 01 memimpin hierarki visual sehingga pembaca langsung menangkap angka ringkasan serta pertanyaan tren utama.
- **One deliberate accent:** Signal Vermilion (`#B94415` di mode terang, `#F08A54` di mode gelap) dibatasi untuk focus ring keyboard, penanda status blueprint aktif, sorotan seri pembanding/outlier, dan panel error state.
- **Identity motif:** Garis kop atas setebal `3px` berwarna Observatory Cobalt (`--core-primary`) pada area masthead/kartu utama, penanda aktif bar vertikal `3px` pada item Sidebar aktif, serta nomor indeks monospace tabular (`01`..`06`) di samping setiap judul chart berbentuk pertanyaan analitik.

---

## 2. Sistem Warna Teruji WCAG AA (R-01, R-21, R-25, R-29)

Seluruh pasangan warna dihitung menggunakan `contrast-check.py` (WCAG 2.x relative luminance). Standar minimum yang dipenuhi: teks normal >= 4.5:1, teks besar (>= 18px) dan batas kontrol non-teks >= 3.0:1.

### Mode Terang (Default untuk Proyektor Presentasi & Layar Terang)

| Token CSS | Figma Variable | Hex | Peran & Alasan (R-31) | Rasio Kontras Terukur |
|---|---|---|---|---|
| `--bg-canvas` | `color/bg/canvas` | `#F4F5F2` | Latar kanvas abu-mineral agar tidak menyilaukan saat demo 10 menit di proyektor kelas | Basis kanvas |
| `--bg-surface` | `color/bg/surface` | `#FFFFFF` | Permukaan sidebar, navbar, kartu statistik, panel informasi, dan panel chart | Basis panel |
| `--bg-subtle` | `color/bg/subtle` | `#EAECE6` | Latar kepala tabel, well filter, dan state hover nav tanpa menambah kotak bertumpuk | `6.35:1` (`--ink-secondary`) |
| `--ink-primary` | `color/ink/primary` | `#161B22` | Judul, nilai KPI, label navigasi aktif, dan teks primer | `15.81:1` (canvas), `17.30:1` (surface) |
| `--ink-secondary` | `color/ink/secondary` | `#4B5563` | Subjudul, deskripsi panel, label sumbu, dan catatan sumber | `6.91:1` (canvas), `7.56:1` (surface) |
| `--border-hairline` | `color/border/hairline` | `#D4D8CE` | Garis pemisah sidebar, navbar, panel, dan baris tabel | Struktural |
| `--border-control` | `color/border/control` | `#5E6773` | Garis tepi input, `<select>`, dan tombol sekunder (WCAG 1.4.11) | `5.24:1` (canvas), `5.73:1` (surface) |
| `--core-primary` | `color/core/primary` | `#1B4D7A` | Observatory Cobalt: aksi primer, penanda aktif sidebar, garis identitas, seri data 1 | `8.79:1` (surface), `8.79:1` teks putih |
| `--core-secondary` | `color/core/secondary` | `#2D6A5E` | Pine Slate: seri data sekunder dan aksen struktural sekunder | `6.30:1` (surface) |
| `--accent` | `color/accent/signal` | `#B94415` | Signal Vermilion: focus ring keyboard, tag status blueprint, sorotan seri 2, dan error | `5.38:1` (surface), `4.92:1` (canvas), `5.38:1` teks putih |
| `--alert-bg` | `color/state/alert-bg` | `#FBF0EB` | Latar panel error state | `15.46:1` (`--ink-primary`), `4.81:1` (`--accent`) |
| `--info-bg` | `color/state/info-bg` | `#EBF3F7` | Latar item sidebar aktif, header Panel Informasi, dan indeks chart | `15.40:1` (`--ink-primary`), `7.83:1` (`--core-primary`) |

### Mode Gelap (Toggle Bekerja Penuh di Seluruh Komponen, R-21 & R-34)

| Token CSS | Figma Variable | Hex | Rasio Kontras Terukur |
|---|---|---|---|
| `--bg-canvas` | `color/bg/canvas` | `#111519` | Basis kanvas gelap |
| `--bg-surface` | `color/bg/surface` | `#191F26` | Permukaan sidebar, navbar, kartu, dan chart gelap |
| `--bg-subtle` | `color/bg/subtle` | `#232B34` | `6.58:1` (`--ink-secondary`) |
| `--ink-primary` | `color/ink/primary` | `#EFF3F7` | `16.45:1` (canvas), `14.88:1` (surface) |
| `--ink-secondary` | `color/ink/secondary` | `#A6B1BD` | `8.42:1` (canvas), `7.62:1` (surface) |
| `--border-hairline` | `color/border/hairline` | `#2E3843` | Pemisah struktural gelap |
| `--border-control` | `color/border/control` | `#7D8B99` | `5.26:1` (canvas), `4.76:1` (surface) |
| `--core-primary` | `color/core/primary` | `#63A4E0` | `6.26:1` (surface), `6.91:1` teks `#111519` |
| `--core-secondary` | `color/core/secondary` | `#56B8A3` | `6.94:1` (surface) |
| `--accent` | `color/accent/signal` | `#F08A54` | `6.69:1` (surface), `7.40:1` teks `#111519` |
| `--alert-bg` | `color/state/alert-bg` | `#2A1A14` | `14.99:1` (`--ink-primary`), `6.74:1` (`--accent`) |
| `--info-bg` | `color/state/info-bg` | `#152533` | `14.01:1` (`--ink-primary`), `5.89:1` (`--core-primary`) |

### Palet Data Kategorikal Ramah Buta Warna (Maksimal 6 Seri, `/data-visualization`)

Seluruh warna grafik Chart.js dipetakan dari variabel CSS milik Anggota 3 sehingga perubahan tema Light/Dark otomatis memperbarui tinta grafik Anggota 2. Pasangan utama memakai Biru Cobalt vs Oranye Vermilion (menghindari merah-hijau) disertai pembeda pola garis dan bentuk titik.

| Urutan Seri | Token CSS | Light Hex (vs `#FFFFFF`) | Dark Hex (vs `#191F26`) | Pembeda Non-Warna |
|---|---|---|---|---|
| Seri 1 (Utama) | `--chart-1` | `#1B4D7A` (`8.79:1`) | `#63A4E0` (`6.26:1`) | Solid `[]`, titik bulat (`circle`) |
| Seri 2 (Pembanding / Sorotan) | `--chart-2` | `#B94415` (`5.38:1`) | `#F08A54` (`6.69:1`) | Putus `[6, 4]`, titik kotak (`rect`) |
| Seri 3 | `--chart-3` | `#2D6A5E` (`6.30:1`) | `#56B8A3` (`6.94:1`) | Titik `[2, 3]`, segitiga (`triangle`) |
| Seri 4 | `--chart-4` | `#7A4E8B` (`6.38:1`) | `#C195D4` (`6.73:1`) | Panjang-titik `[8, 3, 2, 3]`, belah ketupat |
| Seri 5 | `--chart-5` | `#8C6B1F` (`4.96:1`) | `#E0B85C` (`8.84:1`) | Putus pendek `[3, 3]`, silang (`crossRot`) |
| Seri 6 (Lainnya / Netral) | `--chart-6` | `#4E5D6C` (`6.76:1`) | `#9AA8B7` (`6.84:1`) | Garis tipis `1.5px`, kategori gabungan `"Lainnya"` |

---

## 3. Tipografi, Spasi, Radius, dan Elevasi (R-06, R-11, R-12)

- **Judul Utama & Judul Chart (`--font-serif`):** `IBM Plex Serif` (SemiBold 600, Bold 700), fallback Georgia, serif. Memberi karakter publikasi analitik yang tenang dan mudah dipindai, bukan font bawaan AI (Inter, Geist, Space Grotesk).
- **Body, Navbar, Sidebar, Kontrol, & Tabel (`--font-sans`):** `IBM Plex Sans` (Regular 400, Medium 500, SemiBold 600, Bold 700), fallback system-ui, sans-serif. Wajib menggunakan `font-variant-numeric: tabular-nums` untuk angka pada Card Statistik, label sumbu, tooltip, dan sel tabel.
- **Indeks & Kode Metrik (`--font-mono`):** `IBM Plex Mono` (Medium 500, SemiBold 600) pada `12px` khusus untuk nomor indeks chart `01`..`06`, satuan, dan nama kolom dataset. Dilarang memakai monospace besar untuk judul utama (R-06).

| Figma Text Style | Font | Weight | Desktop | Mobile | Line Height | Peran UI |
|---|---|---|---|---|---|---|
| `Heading/Display` | IBM Plex Serif | Bold (700) | 32px (`clamp(1.5rem, 1.2rem + 1.3vw, 2rem)`) | 24px | 1.2 | Judul halaman utama (`<h1>`) |
| `Heading/Section` | IBM Plex Serif | SemiBold (600) | 20px (`clamp(1.1rem, 1rem + 0.35vw, 1.25rem)`) | 18px | 1.3 | Judul chart berbentuk pertanyaan (`<h2>`) |
| `Heading/Card` | IBM Plex Sans | SemiBold (600) | 15px | 15px | 1.35 | Header Panel Informasi, judul sub-bagian |
| `Metric/Value` | IBM Plex Sans | Bold (700) | 28px | 24px | 1.15 | Angka Card Statistik (`tabular-nums`) |
| `Body/Default` | IBM Plex Sans | Regular (400) | 15px | 15px | 1.55 | Narasi konteks, deskripsi, sel tabel |
| `Body/Small` | IBM Plex Sans | Regular (400) | 13px | 13px | 1.45 | Caption, label sumbu, tooltip, catatan sumber |
| `Label/Control` | IBM Plex Sans | SemiBold (600) | 14px | 14px | 1.2 | Item Sidebar, link Navbar, `<label>`, tombol |
| `Mono/Index` | IBM Plex Mono | SemiBold (600) | 12px | 12px | 1.2 | Indeks `01`..`06`, tag status blueprint |

- **Spasi:** `4px` (xs), `8px` (sm), `12px` (md-tight), `16px` (md), `24px` (lg / padding panel desktop), `32px` (xl).
- **Radius (R-11):** `4px` (`--radius-sm`) untuk tombol, input, item sidebar aktif, dan badge status; `6px` (`--radius-md`) untuk Stat Card, Info Panel, dan panel chart; `2px` untuk ujung batang Bar Chart. Nol bentuk pill seragam.
- **Elevasi (R-12):** Semua permukaan duduk datar di atas `--bg-canvas` dengan garis tepi `1px solid --border-hairline`. Satu-satunya bayangan (`Shadow/Tooltip`: `0 8px 24px rgba(22, 27, 34, 0.14)`) digunakan khusus pada **Chart.js hover tooltip** dan **Mobile Sidebar Drawer Sheet**.

---

## 4. Spesifikasi Komponen UI Inti Anggota 3

Sesuai jobdesk Anggota 3, seluruh komponen shell dan informasi dirancang bebas pola "Scaffold Sidebar" maupun "Stat Card fiktif" (`antislop-ui`):

### A. Sidebar Navigasi (`Sidebar` Expanded `240px` / Collapsed `68px` / Mobile Sheet)
- **Pengelompokan eksplisit:** Dibagi menjadi 2 grup berlabel tenang (`VISUALISASI` dan `INFORMASI`), hanya berisi tautan bagian yang benar-benar ada di halaman (R-24).
- **Penanda item aktif ganda (R-25):** Item aktif ditandai oleh **bentuk** (bilah vertikal `3px` berwarna `--core-primary` di sisi kiri + latar `--info-bg`) sekaligus **ketebalan teks** (`SemiBold` + warna `--core-primary`), sehingga penanda tetap jelas ketika sidebar diciutkan ke mode ikon `68px` maupun bagi pengguna buta warna.
- **Ikon relevan (R-04):** Setiap baris memakai SVG khusus domain grafik (tren garis, batang, proporsi lingkaran, sebaran titik, tabel, info sumber, panah ciutkan), bukan ikon AI generik.
- **Aksesibilitas (R-03, R-26, R-32, R-39):** Setiap baris minimal tinggi `44px`. Tombol `"Ciutkan"` memakai `<button type="button" aria-expanded="true" aria-controls="app-sidebar">`. Saat diciutkan menjadi ikon saja, setiap tautan tetap membawa `aria-label` dan `title`. Di layar `< 640px`, sidebar berubah menjadi **Sheet Drawer** yang dipicu tombol berlabel `"Menu"`, dapat ditutup dengan tombol `"Tutup"` atau tombol `Escape`, lalu mengembalikan fokus ke tombol pemicu.

### B. Navbar Atas (`Navbar`, tinggi `64px`)
- Berisi identitas singkat/nama sumber aktif (`[NAMA SUMBER DATA RESMI]`), tag status jujur (`Mode Blueprint: Menunggu Dataset Anggota 1`), serta kontrol global kanan: tombol `"Unduh CSV"` dan tombol toggle tema `"Mode Gelap"` / `"Mode Terang"` (`aria-pressed`).
- Pada mobile (`< 640px`), tombol berlabel `"Menu"` ditempatkan di kiri Navbar dengan ukuran target sentuh minimal `44x44px`. Tidak ada link buntu di Navbar (R-24).

### C. Card Statistik (`StatCard` Primary vs Standard)
- Menghindari 4 kartu seragam dengan angka dan persentase `+12%` karangan (`antislop-ui`: Stat Cards With Invented Numbers, R-17, R-38).
- Menggunakan **3 kartu berhierarki**:
  1. `Emphasis=Primary` (sorotan utama): ditandai garis tepi atas `3px solid --core-primary` untuk membedakan metrik agregat utama.
  2. `Emphasis=Standard` (2 kartu pendukung): permukaan datar `1px solid --border-hairline` untuk rata-rata/median dan kategori tertinggi.
- Seluruh nilai memakai placeholder jujur `[REAL DATA] [SATUAN]` dan catatan cakupan filter tanpa delta palsu.

### D. Panel Informasi (`InfoPanel`: Metadata Dataset & Metodologi)
- Menampung informasi wajib Bagian 2A Pedoman Proyek Akhir secara terstruktur: **Nama Dataset**, **URL Sumber Resmi** (tautan aktif), **Jumlah Baris Data** (`>= 10 baris`), **Satuan Pengukuran**, serta ringkasan **Variabel & Filter Aktif**.
- Menggunakan strip kepala `--info-bg` dengan border bawah `1px` dan tanpa kotak bersarang di dalamnya (bebas Nested Boxes).

### E. Tiga UI States Wajib (R-27)
- **Loading State (`role="status"`):** Indikator progres bar Cobalt + judul `"Memuat dataset visualisasi"` + penjelasan sumber yang sedang dimuat.
- **Empty State:** Menjelaskan penyebab (`"Filter kategori dan periode aktif menghasilkan 0 baris"`) + tombol aksi `"Reset Filter"`.
- **Error State (`role="alert"`):** Latar `--alert-bg` + border `--accent` + penyebab kegagalan + tombol aksi `"Muat Ulang Data"`.

---

## 5. Wireframe & Responsivitas 3 Rentang Layar (Hari 1 & 2 Anggota 3)

Layout dirancang kontinu di 3 rentang lebar (bukan desktop yang sekadar diperkecil di ponsel, `antislop-layoutmobile` & R-03):

| Rentang | Breakpoint CSS | Struktur Grid & Shell | Perilaku Komponen & Target Sentuh |
|---|---|---|---|
| **Desktop** | `>= 1024px` (desain `1440px`) | `grid-template-columns: 240px minmax(0, 1fr)`. Sidebar Expanded `240px` di kiri + Area Kerja `1200px` (`padding: 24px`, lebar konten `1152px`). | Navbar `64px` inline. Filter Bar 1 baris. Baris Stat Cards (`3` kolom) + `InfoPanel` penuh di atas grid chart 2 kolom (`566px + 20px + 566px`). Tabel full-width. |
| **Tablet / Laptop Kecil** | `640px` hingga `1023px` (desain `768px`) | `grid-template-columns: 68px minmax(0, 1fr)`. Sidebar otomatis beralih ke **Collapsed Icon Rail (`68px`)** dengan penanda aktif tetap terlihat; area kerja `700px` (`padding: 20px`). | Filter Bar 2 kolom. Stat Cards grid 2 kolom (`Primary` span penuh atau seimbang). Chart menumpuk 1 kolom di lebar penuh yang nyaman dibaca tanpa menyempit. |
| **Mobile** | `< 640px` (desain `390px`) | `grid-template-columns: minmax(0, 1fr)`. Sidebar tersembunyi dan muncul sebagai **Overlay Sheet Drawer** (`280px`, `Shadow/Tooltip`) dari kiri saat tombol `"Menu"` diketuk. | Padding halaman `16px`. Semua `<select>`, `<button>`, dan baris drawer minimal `44x44px` dengan celah >= `8px`. Chart memakai wadah kompak (`height: 220px-260px`) dengan tooltip via tap. Tabel dibungkus `.table-wrap { overflow-x: auto }` agar nol overflow horizontal pada halaman. |

---

## 6. Styling Blueprint untuk Semua 6 Tipe Chart.js (Integrasi Anggota 2 + 3)

Sambil menunggu Anggota 1 menentukan dataset, Anggota 3 menyiapkan sistem wadah, header pertanyaan, palet warna ramah buta warna, legenda interaktif, dan tooltip untuk keenam tipe chart (`/data-visualization`, `/data-scientist`, `/build-dashboard`):

| Kode | Tipe Chart.js | Kapan Dipilih (Data Analyst + Viz) | Standar Styling Anggota 3 |
|---|---|---|---|
| **01** | **Line Chart** | Tren kronologis terhadap waktu | Garis `2.5px`, pembeda `borderDash` + `pointStyle` (`circle`/`rect`/`triangle`), grid horizontal halus `--border-hairline`, tooltip mengambang `Shadow/Tooltip`. |
| **02** | **Bar Chart** (Horizontal / Vertical) | Perbandingan kategori & peringkat | Wajib mulai dari `0` (`beginAtZero: true`). Radius ujung batang `2px`. Orientasi horizontal saat kategori > 6 agar label tidak miring 90 derajat. |
| **03** | **Doughnut / Pie Chart** | Proporsi bagian-terhadap-keseluruhan (maks. 5 kategori) | `cutout: '62%'`, celah pemisah irisan `2px` warna `--bg-surface`, ringkasan total di tengah + legenda eksternal kanan berisi nilai dan persen. Jika kategori > 5, alihkan ke **Chart 05**. |
| **04** | **Scatter Plot** | Korelasi & outlier dua variabel numerik | Bentuk titik berbeda per grup (`circle` vs `rect`, diameter `8-9px`), garis referensi tren putus-putus `1.5px --ink-secondary`, kedua sumbu wajib menampilkan satuan. |
| **05** | **Stacked Bar Chart** | Komposisi lintas periode atau > 5 kategori | Batang vertikal bertumpuk mulai dari `0`, maksimal 5 segmen warna berurutan `--chart-1..5`. |
| **06** | **Mixed Bar + Line Chart** | Volume absolut + laju persentase bersamaan | Batang volume (`--chart-1`, opacity `0.85`) terikat label sumbu kiri berwarna `--chart-1`; garis laju (`--chart-2`) terikat label sumbu kanan berwarna `--chart-2`. |

---

## 7. Arsitektur CSS (`style.css`) & Micro-Interaction (Hari 1 & 2 Anggota 3)

Lihat file [`tokens.css`](./tokens.css) dan [`tokens.json`](./tokens.json) di folder ini untuk variabel CSS dan JSON yang disinkronkan 1:1 dengan Figma Variables.

---

## 8. Kontrak Integrasi Tim & Checklist Hari 3 Anggota 3

### Pembagian Tanggung Jawab Antara Anggota 3 dan Tim
- **Anggota 1 (`@felita IF F`):** Menyerahkan topik, minimal 10 baris data nyata, variabel, nama & URL sumber resmi untuk mengisi `InfoPanel` dan judul chart.
- **Anggota 2 (`@Panji Scamer`):** Mengisi `<canvas>` Chart.js di dalam `.chart-panel` milik Anggota 3 dan membaca warna seri lewat `getComputedStyle(document.documentElement).getPropertyValue('--chart-1')` agar Light/Dark mode selalu sinkron.
- **Anggota 3 (`Adit`):** Memegang wireframe, Figma Design System, `style.css`, komponen Navbar, Sidebar (Expanded/Collapsed + Mobile Drawer), Stat Cards, Info Panel, responsivitas Desktop/Tablet/Mobile, animasi CSS, serta screenshot laporan.
- **Anggota 4 (`@Ervan Hapiz`):** Menghubungkan dataset nyata ke nilai `StatCard`, `InfoPanel`, filter dropdown, dan state Loading/Empty/Error.
- **Anggota 5 (`@Hendwi`):** Integrasi GitHub, pengujian lintas perangkat, deployment Vercel static (`*.vercel.app`), `README.md`, dan penggabungan laporan.

### Checklist Dokumentasi & Screenshot Hari 3 (Untuk Laporan 4-6 Halaman & Slide Maks. 8 Slide)
- [ ] Screenshot Desktop `1440px` Mode Terang dan Mode Gelap (memperlihatkan Sidebar Expanded, Navbar, Stat Cards, Info Panel, dan 3+ chart nyata).
- [ ] Screenshot Tablet `768px` (Sidebar Collapsed Icon Rail) dan Mobile `390px` (tampilan utama + Mobile Sidebar Sheet terbuka) tanpa overflow horizontal.
- [ ] Screenshot interaksi aktif: hover tooltip Chart.js, filter terpilih, dan toggle legend.
- [ ] Lampirkan ringkasan palet warna + rasio kontras WCAG AA pada bagian Desain/Visualisasi laporan.

---

## 9. Daftar Alasan Keputusan Desain (Antislop R-31)

- **Mengapa shell Sidebar (collapsible) + Navbar dan bukan topbar polos?** Jobdesk Anggota 3 secara eksplisit mensyaratkan komponen navbar, sidebar, card statistik, dan panel informasi; merancang sidebar yang dapat diciutkan (`240px` -> `68px` -> Mobile Sheet) mencegah pola Scaffold Sidebar yang rusak di layar sempit.
- **Mengapa 1 Stat Card berpenekanan Primary + 2 Standard dan bukan 4 kartu kembar?** Membedakan metrik agregat utama dari metrik pendukung membangun hierarki baca yang jelas dan menghindari pola 4 kartu statistik seragam bawaan AI.
- **Mengapa palet Observatory Cobalt (`#1B4D7A`) + Signal Vermilion (`#B94415`) di atas `#F4F5F2`?** Pasangan biru-oranye ramah buta warna merah-hijau, seluruh pasangan lolos WCAG AA (>= 4.8:1), dan permukaan off-white nyaman dilihat pada proyektor presentasi.
- **Mengapa `IBM Plex Serif` + `IBM Plex Sans` + `IBM Plex Mono` kecil?** Serif memisahkan pertanyaan analitik secara editorial, Sans menjaga keterbacaan kontrol dan angka tabular (`tabular-nums`), sedangkan Mono dibatasi untuk nomor indeks `01`..`06` dan tag status.
- **Mengapa seluruh 6 tipe chart disediakan dengan placeholder `[REAL DATA]`?** Dataset Anggota 1 belum final; menjaga nol angka fiktif memenuhi antislop (R-17, R-38) dan larangan data dummy Pedoman CAK4XBB3 Bagian 7.
