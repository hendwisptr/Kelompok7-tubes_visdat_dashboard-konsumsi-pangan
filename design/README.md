# UI/UX Design Exports & Design System (Anggota 3)

Dokumentasi dan ekspor aset desain antarmuka untuk **Dashboard Pola Pengeluaran Pangan Jawa Tengah (2018–2026)** — Proyek Akhir **CAK4XBB3 Visualisasi Data** (Kelompok 7).

- **Peran:** Anggota 3 (Adit) — UI/UX Designer & Styling
- **Sumber Figma:** [CAK4XBB3 — Dashboard Visualisasi Data (Blueprint)](https://www.figma.com/design/PDUAkeDDAfM92op5z6a54S/CAK4XBB3--Dashboard-Visualisasi-Data--Anggota-2-Chart.js-Blueprint-?node-id=9-2)

## Isi Folder `design/`

| File | Deskripsi |
|---|---|
| [`DESIGN.md`](./DESIGN.md) | Spesifikasi lengkap Design System, Wireframe 3 breakpoint, palet warna WCAG AA (Light & Dark), tipografi, komponen inti, dan kontrak integrasi Chart.js |
| [`tokens.css`](./tokens.css) | CSS Custom Properties (`:root` dan `[data-theme="dark"]`) yang disinkronkan 1:1 dengan Figma Variables beserta utilitas aksesibilitas dan animasi |
| [`tokens.json`](./tokens.json) | Ekspor token desain terstruktur dalam format JSON (warna Light/Dark, palet 6 seri chart ramah buta warna, tipografi, radius, elevasi, breakpoint) |
| [`exports/`](./exports/) | Ekspor PNG resolusi asli seluruh 5 halaman desain Figma |

## Daftar Ekspor Halaman Figma (`exports/`)

| Halaman Figma | Frame | File | Resolusi |
|---|---|---|---|
| **00 Wireframe & Layout Architecture** | Wireframe Desktop 1440px, Tablet 768px, Mobile 390px | [`00-wireframe-layout-architecture.png`](./exports/00-wireframe-layout-architecture.png) | `1460 × 1188` |
| **01 Foundations & Tokens** | Foundations Specimen Sheet (Light/Dark, Chart Palette, Type Scale) | [`01-foundations-tokens.png`](./exports/01-foundations-tokens.png) | `1360 × 1602` |
| **02 Components & Chart Library** | Shell (Sidebar, Navbar, StatCard, InfoPanel), Controls, States & 6 Chart.js | [`02-components-chart-library.png`](./exports/02-components-chart-library.png) | `2956 × 2154` |
| **03 Dashboard Views (Light & Dark)** | Desktop 1440px — Light Mode | [`03-desktop-1440px-light.png`](./exports/03-desktop-1440px-light.png) | `1440 × 2404` |
| **03 Dashboard Views (Light & Dark)** | Desktop 1440px — Dark Mode | [`03-desktop-1440px-dark.png`](./exports/03-desktop-1440px-dark.png) | `1440 × 2404` |
| **04 Responsive & States** | Tablet 768px (68px Collapsed Rail + Main) | [`04-tablet-768px.png`](./exports/04-tablet-768px.png) | `768 × 1470` |
| **04 Responsive & States** | Mobile 390px (Default Reflow) | [`04-mobile-390px-default.png`](./exports/04-mobile-390px-default.png) | `390 × 1148` |
| **04 Responsive & States** | Mobile 390px (Sidebar Sheet Drawer Open) | [`04-mobile-390px-drawer-open.png`](./exports/04-mobile-390px-drawer-open.png) | `390 × 844` |
| **04 Responsive & States** | UI States Showcase (Loading, Empty, Error — Light & Dark) | [`04-ui-states-showcase.png`](./exports/04-ui-states-showcase.png) | `390 × 1150` |

## Pratinjau Desain

### 00 — Wireframe & Layout Architecture
![Wireframe & Layout Architecture](./exports/00-wireframe-layout-architecture.png)

### 01 — Foundations & Design Tokens
![Foundations & Design Tokens](./exports/01-foundations-tokens.png)

### 02 — Components & Chart.js Library
![Components & Chart Library](./exports/02-components-chart-library.png)

### 03 — Desktop 1440px (Light & Dark Mode)

| Light Mode | Dark Mode |
|---|---|
| ![Desktop Light Mode](./exports/03-desktop-1440px-light.png) | ![Desktop Dark Mode](./exports/03-desktop-1440px-dark.png) |

### 04 — Responsive (Tablet 768px, Mobile 390px) & UI States

| Tablet 768px | Mobile 390px | Mobile Drawer Open | UI States |
|---|---|---|---|
| ![Tablet 768px](./exports/04-tablet-768px.png) | ![Mobile 390px](./exports/04-mobile-390px-default.png) | ![Mobile Drawer Open](./exports/04-mobile-390px-drawer-open.png) | ![UI States](./exports/04-ui-states-showcase.png) |
