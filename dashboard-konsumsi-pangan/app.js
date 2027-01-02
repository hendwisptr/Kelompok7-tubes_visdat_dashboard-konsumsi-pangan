/**
 * Dashboard Pola Pengeluaran Pangan Jawa Tengah (2018–2026)
 * Logika visualisasi 6 Chart.js, filter dinamis (Tahun / Profil Golongan), count-up KPI, dan tema.
 * Dataset bersih (CONSUMPTION_META, TOTAL_MAKANAN_DATA, KOMODITAS_DATA) dimuat dari ./data/konsumsi_pangan_data.js
 */

const KOMODITAS_LABELS = {
  'MAKANAN MINUMAN JADI': 'Makanan & Minuman Jadi',
  'ROKOK DAN TEMBAKAU': 'Rokok & Tembakau',
  'PADI-PADIAN': 'Padi-padian',
  'SAYUR-SAYURAN': 'Sayur-sayuran',
  'TELUR DAN SUSU': 'Telur & Susu',
  'BUAH-BUAHAN': 'Buah-buahan',
  'IKAN': 'Ikan',
  'DAGING': 'Daging',
  'BAHAN MINUMAN': 'Bahan Minuman',
  'MINYAK DAN KELAPA': 'Minyak & Kelapa',
  'KACANG-KACANGAN': 'Kacang-kacangan',
  'BUMBU-BUMBUAN': 'Bumbu-bumbuan',
  'BAHAN MAKANAN LAINNYA': 'Bahan Makanan Lain',
  'UMBI-UMBIAN': 'Umbi-umbian'
};

const KOMODITAS_GROUPS = {
  'MAKANAN MINUMAN JADI': 'Makanan Jadi & Tembakau',
  'ROKOK DAN TEMBAKAU': 'Makanan Jadi & Tembakau',
  'PADI-PADIAN': 'Pokok, Sayur & Buah',
  'UMBI-UMBIAN': 'Pokok, Sayur & Buah',
  'SAYUR-SAYURAN': 'Pokok, Sayur & Buah',
  'KACANG-KACANGAN': 'Pokok, Sayur & Buah',
  'BUAH-BUAHAN': 'Pokok, Sayur & Buah',
  'IKAN': 'Protein Hewani',
  'DAGING': 'Protein Hewani',
  'TELUR DAN SUSU': 'Protein Hewani',
  'MINYAK DAN KELAPA': 'Minuman, Minyak & Bumbu',
  'BAHAN MINUMAN': 'Minuman, Minyak & Bumbu',
  'BUMBU-BUMBUAN': 'Minuman, Minyak & Bumbu',
  'BAHAN MAKANAN LAINNYA': 'Minuman, Minyak & Bumbu'
};

const SCATTER_GROUP_KEYS = [
  'Makanan Jadi & Tembakau',
  'Pokok, Sayur & Buah',
  'Protein Hewani',
  'Minuman, Minyak & Bumbu'
];

const BRACKET_KEYS = [
  '< 150 000',
  '150 000- 199 999',
  '200 000- 299 999',
  '300 000- 499 999',
  '500 000- 749 999',
  '750 000- 999 999',
  '1 000 000- 1 499 999',
  '> 1 500 000'
];

const BRACKET_SHORT_LABELS = {
  '< 150 000': '<150rb',
  '150 000- 199 999': '150–199rb',
  '200 000- 299 999': '200–299rb',
  '300 000- 499 999': '300–499rb',
  '500 000- 749 999': '500–749rb',
  '750 000- 999 999': '750–999rb',
  '1 000 000- 1 499 999': '1–1,49jt',
  '> 1 500 000': '>1,5jt',
  'Rata-Rata per Kapita': 'Rata-rata Umum'
};

const BRACKET_FULL_LABELS = {
  '< 150 000': 'Golongan < Rp 150.000 / bln',
  '150 000- 199 999': 'Golongan Rp 150.000 – 199.999 / bln',
  '200 000- 299 999': 'Golongan Rp 200.000 – 299.999 / bln',
  '300 000- 499 999': 'Golongan Rp 300.000 – 499.999 / bln',
  '500 000- 749 999': 'Golongan Rp 500.000 – 749.999 / bln',
  '750 000- 999 999': 'Golongan Rp 750.000 – 999.999 / bln',
  '1 000 000- 1 499 999': 'Golongan Rp 1.000.000 – 1.499.999 / bln',
  '> 1 500 000': 'Golongan > Rp 1.500.000 / bln',
  'Rata-Rata per Kapita': 'Rata-rata Umum BPS'
};

const ALL_YEARS = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
const ALL_KOMODITAS_KEYS = Object.keys(KOMODITAS_LABELS);

const LIGHT_COLORS = ['#1d4ed8', '#c2410c', '#0f766e', '#7e22ce', '#64748b', '#b91c1c'];
const DARK_COLORS = ['#60a5fa', '#fb923c', '#2dd4bf', '#c084fc', '#94a3b8', '#f87171'];

const charts = {};
const countFrames = new WeakMap();
let tableRows = [];
let doughnutSlices = [];
let currentAxisTooltipTitles = [];
let isSingleYearState = false;
let sortState = { key: 'avgSelected', direction: -1 };

const wilayahFilter = document.querySelector('#wilayahFilter');
const golonganFilter = document.querySelector('#golonganFilter');
const periodFilter = document.querySelector('#periodFilter');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function isDarkMode() {
  return document.body.classList.contains('dark');
}

function getChartTheme() {
  if (isDarkMode()) {
    return {
      palette: DARK_COLORS,
      text: '#f2f3f0',
      muted: '#a6abb4',
      grid: 'rgba(242, 243, 240, 0.12)',
      border: 'rgba(242, 243, 240, 0.22)'
    };
  }
  return {
    palette: LIGHT_COLORS,
    text: '#1c1e21',
    muted: '#5f6368',
    grid: 'rgba(28, 30, 33, 0.08)',
    border: 'rgba(28, 30, 33, 0.16)'
  };
}

function komoditasLabel(key) {
  return KOMODITAS_LABELS[key] || key;
}

function formatNumber(value, decimals = 0) {
  return Number(value).toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function formatRupiah(value, compact = false) {
  const num = Number(value) || 0;
  if (compact && Math.abs(num) >= 1000) {
    return `Rp ${formatNumber(num / 1000, num >= 100000 ? 0 : 1)} rb`;
  }
  return `Rp ${formatNumber(Math.round(num), 0)}`;
}

function selectedWilayahList() {
  return wilayahFilter.value === 'all' ? ['Perkotaan', 'Perdesaan'] : [wilayahFilter.value];
}

function selectedYears() {
  if (periodFilter.value === 'pre') return [2018, 2019, 2020, 2021];
  if (periodFilter.value === 'post') return [2022, 2023, 2024, 2025, 2026];
  const asNum = Number(periodFilter.value);
  if (ALL_YEARS.includes(asNum)) return [asNum];
  return ALL_YEARS;
}

function periodDescription(years) {
  if (years.length === ALL_YEARS.length) return '2018–2026';
  if (years.length === 1) return `Tahun ${years[0]}`;
  return `${years[0]}–${years[years.length - 1]}`;
}

function mean(values) {
  if (!values.length) return 0;
  return values.reduce((acc, v) => acc + v, 0) / values.length;
}

function countUp(el, target, { duration = 650, prefix = '', decimals = 0, suffix = '' } = {}) {
  const prevFrame = countFrames.get(el);
  if (prevFrame) cancelAnimationFrame(prevFrame);

  const numericTarget = Number.isFinite(target) ? target : 0;
  if (prefersReducedMotion.matches || duration <= 0) {
    el.dataset.countValue = String(numericTarget);
    el.textContent = `${prefix}${formatNumber(numericTarget, decimals)}${suffix}`;
    return;
  }

  const startValue = Number(el.dataset.countValue || 0);
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    const current = startValue + (numericTarget - startValue) * eased;
    el.textContent = `${prefix}${formatNumber(current, decimals)}${suffix}`;

    if (progress < 1) {
      const frameId = requestAnimationFrame(step);
      countFrames.set(el, frameId);
    } else {
      el.dataset.countValue = String(numericTarget);
      el.textContent = `${prefix}${formatNumber(numericTarget, decimals)}${suffix}`;
      countFrames.delete(el);
    }
  }

  const frameId = requestAnimationFrame(step);
  countFrames.set(el, frameId);
}

function chartOptions(extra = {}) {
  const theme = getChartTheme();
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: prefersReducedMotion.matches ? 0 : 750, easing: 'easeOutQuart' },
    interaction: { mode: 'nearest', intersect: false },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: theme.text,
          usePointStyle: true,
          boxWidth: 8
        }
      },
      tooltip: { enabled: true }
    },
    ...extra
  };
}

function applyThemeToChart(chart) {
  const theme = getChartTheme();
  if (chart.options.plugins && chart.options.plugins.legend && chart.options.plugins.legend.labels) {
    chart.options.plugins.legend.labels.color = theme.text;
  }
  if (chart.options.scales) {
    ['x', 'y', 'y1'].forEach((axisKey) => {
      const scale = chart.options.scales[axisKey];
      if (!scale) return;

      if (!scale.ticks) scale.ticks = {};
      scale.ticks.color = theme.muted;

      if (!scale.border) scale.border = {};
      scale.border.color = theme.border;

      if (scale.title) {
        scale.title.color = theme.text;
      }

      if (!scale.grid) scale.grid = {};
      scale.grid.color = theme.grid;
    });
  }
}

function applyTimeAxisConfig(chart, xAxisTitle, isSingleYear) {
  const xScale = chart.options.scales && chart.options.scales.x;
  if (!xScale) return;

  if (!xScale.title) xScale.title = {};
  xScale.title.display = true;
  xScale.title.text = xAxisTitle;

  if (!xScale.ticks) xScale.ticks = {};
  xScale.ticks.autoSkip = false;
  xScale.ticks.maxRotation = isSingleYear ? 25 : 0;
}

function buildFilteredData() {
  const wilayahList = selectedWilayahList();
  const wilayahSet = new Set(wilayahList);
  const golongan = golonganFilter.value;
  const years = selectedYears();
  const yearSet = new Set(years);
  const isSingleYear = years.length === 1;

  // Data terfilter untuk KPI, Ranking Bar, Doughnut, dan Tabel Verifikasi
  const totalFiltered = TOTAL_MAKANAN_DATA.filter(
    (r) => yearSet.has(r.y) && wilayahSet.has(r.w) && r.g === golongan
  );
  const komoditasFiltered = KOMODITAS_DATA.filter(
    (r) => yearSet.has(r.y) && wilayahSet.has(r.w) && r.g === golongan
  );

  // Perbandingan Kota vs Desa pada golongan & tahun terpilih
  const totalUrbanRows = TOTAL_MAKANAN_DATA.filter(
    (r) => yearSet.has(r.y) && r.w === 'Perkotaan' && r.g === golongan
  );
  const totalRuralRows = TOTAL_MAKANAN_DATA.filter(
    (r) => yearSet.has(r.y) && r.w === 'Perdesaan' && r.g === golongan
  );

  // Statistik per 14 komoditas
  const komoditasStats = ALL_KOMODITAS_KEYS.map((key) => {
    const rowsSel = komoditasFiltered.filter((r) => r.k === key);
    const rowsUrb = KOMODITAS_DATA.filter(
      (r) => r.k === key && yearSet.has(r.y) && r.w === 'Perkotaan' && r.g === golongan
    );
    const rowsRur = KOMODITAS_DATA.filter(
      (r) => r.k === key && yearSet.has(r.y) && r.w === 'Perdesaan' && r.g === golongan
    );
    return {
      key,
      label: komoditasLabel(key),
      avgSelected: mean(rowsSel.map((r) => r.v)),
      urban: mean(rowsUrb.map((r) => r.v)),
      rural: mean(rowsRur.map((r) => r.v)),
      maxVal: rowsSel.length ? Math.max(...rowsSel.map((r) => r.v)) : 0,
      hasData: rowsSel.length > 0
    };
  }).sort((a, b) => b.avgSelected - a.avgSelected);

  // Top 4 komoditas + Lainnya (gabungan 10 komoditas) untuk Doughnut & Stacked Bar
  const top4Keys = komoditasStats.slice(0, 4).map((item) => item.key);
  const top4Set = new Set(top4Keys);
  const othersSum = komoditasStats.slice(4).reduce((acc, item) => acc + item.avgSelected, 0);

  // Scatter points: Perdesaan (X) vs Perkotaan (Y) per (tahun, komoditas) pada golongan aktif
  const ruralLookup = new Map();
  KOMODITAS_DATA.forEach((r) => {
    if (yearSet.has(r.y) && r.g === golongan && r.w === 'Perdesaan') {
      ruralLookup.set(`${r.y}|${r.k}`, r.v);
    }
  });

  const scatterByGroup = Object.fromEntries(SCATTER_GROUP_KEYS.map((g) => [g, []]));
  KOMODITAS_DATA.forEach((r) => {
    if (yearSet.has(r.y) && r.g === golongan && r.w === 'Perkotaan') {
      const ruralVal = ruralLookup.get(`${r.y}|${r.k}`);
      if (ruralVal !== undefined) {
        const grp = KOMODITAS_GROUPS[r.k];
        scatterByGroup[grp].push({
          x: ruralVal,
          y: r.v,
          year: r.y,
          commodity: komoditasLabel(r.k)
        });
      }
    }
  });

  // Bucket sumbu X untuk 3 chart deret waktu/profil (Line, Stacked, Mixed):
  // - Multi-tahun: sumbu X = Tahun (2018..2026) pada golongan terpilih
  // - 1 Tahun: sumbu X = Kelas Golongan Pengeluaran (<150rb .. >1,5jt) pada tahun tersebut
  let bucketKeys = [];
  let bucketLabels = [];
  let tooltipTitles = [];
  let xAxisTitle = '';

  if (!isSingleYear) {
    bucketKeys = years.map(String);
    bucketLabels = years.map(String);
    tooltipTitles = years.map((y) => `Tahun ${y} · ${BRACKET_SHORT_LABELS[golongan]}`);
    xAxisTitle = 'Tahun Survei';
  } else {
    const singleYear = years[0];
    // Hanya tampilkan kelas golongan yang punya data pada tahun tersebut agar sumbu rapi
    const activeBrackets = BRACKET_KEYS.filter((bKey) =>
      TOTAL_MAKANAN_DATA.some((r) => r.y === singleYear && wilayahSet.has(r.w) && r.g === bKey)
    );
    bucketKeys = activeBrackets;
    bucketLabels = activeBrackets.map((b) => BRACKET_SHORT_LABELS[b]);
    tooltipTitles = activeBrackets.map((b) => `${BRACKET_FULL_LABELS[b]} (${singleYear})`);
    xAxisTitle = `Golongan Pengeluaran (Rp/kapita/bln) — Tahun ${singleYear}`;
  }

  // Hitung seri Line (Perkotaan vs Perdesaan), Stacked (Top 4 + Lainnya), dan Mixed (Total + % YoY / % Makanan Jadi)
  const lineSeries = wilayahList.map((wName) => {
    const values = bucketKeys.map((bKey) => {
      const match = !isSingleYear
        ? TOTAL_MAKANAN_DATA.filter((r) => String(r.y) === bKey && r.w === wName && r.g === golongan)
        : TOTAL_MAKANAN_DATA.filter((r) => r.y === years[0] && r.w === wName && r.g === bKey);
      return match.length ? Math.round(mean(match.map((r) => r.v))) : null;
    });
    return { wilayah: wName, values };
  });

  const stackedSeries = [
    ...top4Keys.map((kKey) => ({
      key: kKey,
      label: komoditasLabel(kKey),
      values: bucketKeys.map((bKey) => {
        const match = !isSingleYear
          ? KOMODITAS_DATA.filter((r) => String(r.y) === bKey && wilayahSet.has(r.w) && r.g === golongan && r.k === kKey)
          : KOMODITAS_DATA.filter((r) => r.y === years[0] && wilayahSet.has(r.w) && r.g === bKey && r.k === kKey);
        return match.length ? Math.round(mean(match.map((r) => r.v))) : 0;
      })
    })),
    {
      key: 'LAINNYA',
      label: 'Lainnya (10 komoditas)',
      values: bucketKeys.map((bKey) => {
        const otherKeys = ALL_KOMODITAS_KEYS.filter((k) => !top4Set.has(k));
        const sumOthers = otherKeys.reduce((acc, kKey) => {
          const match = !isSingleYear
            ? KOMODITAS_DATA.filter((r) => String(r.y) === bKey && wilayahSet.has(r.w) && r.g === golongan && r.k === kKey)
            : KOMODITAS_DATA.filter((r) => r.y === years[0] && wilayahSet.has(r.w) && r.g === bKey && r.k === kKey);
          return acc + (match.length ? mean(match.map((r) => r.v)) : 0);
        }, 0);
        return Math.round(sumOthers);
      })
    }
  ];

  const mixedTotals = bucketKeys.map((bKey) => {
    const match = !isSingleYear
      ? TOTAL_MAKANAN_DATA.filter((r) => String(r.y) === bKey && wilayahSet.has(r.w) && r.g === golongan)
      : TOTAL_MAKANAN_DATA.filter((r) => r.y === years[0] && wilayahSet.has(r.w) && r.g === bKey);
    return match.length ? Math.round(mean(match.map((r) => r.v))) : 0;
  });

  const mixedSecondaryLine = bucketKeys.map((bKey, idx) => {
    if (!isSingleYear) {
      if (idx === 0 || !mixedTotals[idx - 1] || !mixedTotals[idx]) return null;
      return Number((((mixedTotals[idx] - mixedTotals[idx - 1]) / mixedTotals[idx - 1]) * 100).toFixed(2));
    }
    // Mode 1 Tahun: porsi (%) Makanan & Minuman Jadi terhadap Total Pangan pada tiap golongan
    const tot = mixedTotals[idx];
    if (!tot) return null;
    const mJadi = KOMODITAS_DATA.filter(
      (r) => r.y === years[0] && wilayahSet.has(r.w) && r.g === bKey && r.k === 'MAKANAN MINUMAN JADI'
    );
    return mJadi.length ? Number(((mean(mJadi.map((r) => r.v)) / tot) * 100).toFixed(1)) : null;
  });

  return {
    wilayahList,
    golongan,
    years,
    isSingleYear,
    xAxisTitle,
    bucketKeys,
    bucketLabels,
    tooltipTitles,
    totalFiltered,
    totalUrbanAvg: mean(totalUrbanRows.map((r) => r.v)),
    totalRuralAvg: mean(totalRuralRows.map((r) => r.v)),
    komoditasStats,
    top4Keys,
    othersSum,
    scatterByGroup,
    lineSeries,
    stackedSeries,
    mixedTotals,
    mixedSecondaryLine
  };
}

function createCharts() {
  charts.line = new Chart(document.querySelector('#lineChart'), {
    type: 'line',
    data: { labels: [], datasets: [] },
    options: chartOptions({
      plugins: {
        legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8 } },
        tooltip: {
          callbacks: {
            title(items) {
              return currentAxisTooltipTitles[items[0]?.dataIndex] || items[0]?.label || '';
            },
            label(context) {
              return `${context.dataset.label}: ${formatRupiah(context.parsed.y)} / minggu`;
            }
          }
        }
      },
      scales: {
        x: { title: { display: true, text: 'Tahun Survei' } },
        y: {
          beginAtZero: false,
          title: { display: true, text: 'Pengeluaran (Rp/minggu)' },
          ticks: {
            callback(value) {
              return formatRupiah(value, true);
            }
          }
        }
      }
    })
  });

  charts.bar = new Chart(document.querySelector('#barChart'), {
    type: 'bar',
    data: { labels: [], datasets: [] },
    options: chartOptions({
      indexAxis: 'y',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(context) {
              return `${formatRupiah(context.parsed.x)} / kapita / minggu`;
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          title: { display: true, text: 'Pengeluaran (Rp/minggu)' },
          ticks: {
            callback(value) {
              return formatRupiah(value, true);
            }
          }
        },
        y: {
          title: { display: false, text: 'Komoditas' },
          ticks: { autoSkip: false, font: { size: 11.5 } }
        }
      }
    })
  });

  charts.doughnut = new Chart(document.querySelector('#doughnutChart'), {
    type: 'doughnut',
    data: { labels: [], datasets: [] },
    options: chartOptions({
      cutout: '62%',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(context) {
              const ds = context.dataset.data;
              const visibleTotal = ds.reduce(
                (acc, v, idx) => (context.chart.getDataVisibility(idx) ? acc + v : acc),
                0
              );
              const percent = visibleTotal ? (context.parsed / visibleTotal) * 100 : 0;
              return `${context.label}: ${formatRupiah(context.parsed)} (${formatNumber(percent, 1)}%)`;
            }
          }
        }
      }
    })
  });

  charts.scatter = new Chart(document.querySelector('#scatterChart'), {
    type: 'scatter',
    data: { datasets: [] },
    options: chartOptions({
      plugins: {
        legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8 } },
        tooltip: {
          callbacks: {
            title(items) {
              const pt = items[0]?.raw;
              return pt ? `${pt.commodity} (${pt.year})` : 'Komoditas Pangan';
            },
            label(context) {
              const pt = context.raw;
              const diff = pt.y - pt.x;
              const sign = diff >= 0 ? '+' : '';
              return [
                `Perdesaan (X): ${formatRupiah(pt.x)}`,
                `Perkotaan (Y): ${formatRupiah(pt.y)}`,
                `Selisih Kota–Desa: ${sign}${formatRupiah(diff)}`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          title: { display: true, text: 'Perdesaan (Rp/minggu)' },
          ticks: { callback: (v) => formatRupiah(v, true) }
        },
        y: {
          beginAtZero: true,
          title: { display: true, text: 'Perkotaan (Rp/minggu)' },
          ticks: { callback: (v) => formatRupiah(v, true) }
        }
      }
    })
  });

  charts.stacked = new Chart(document.querySelector('#stackedChart'), {
    type: 'bar',
    data: { labels: [], datasets: [] },
    options: chartOptions({
      plugins: {
        legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8 } },
        tooltip: {
          callbacks: {
            title(items) {
              return currentAxisTooltipTitles[items[0]?.dataIndex] || items[0]?.label || '';
            },
            label(context) {
              return `${context.dataset.label}: ${formatRupiah(context.parsed.y)}`;
            }
          }
        }
      },
      scales: {
        x: { stacked: true, title: { display: true, text: 'Tahun Survei' } },
        y: {
          stacked: true,
          beginAtZero: true,
          title: { display: true, text: 'Pengeluaran (Rp/minggu)' },
          ticks: { callback: (v) => formatRupiah(v, true) }
        }
      }
    })
  });

  charts.mixed = new Chart(document.querySelector('#mixedChart'), {
    type: 'bar',
    data: { labels: [], datasets: [] },
    options: chartOptions({
      plugins: {
        legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8 } },
        tooltip: {
          callbacks: {
            title(items) {
              return currentAxisTooltipTitles[items[0]?.dataIndex] || items[0]?.label || '';
            },
            label(context) {
              if (context.dataset.yAxisID === 'y1') {
                return `${context.dataset.label}: ${formatNumber(context.parsed.y, isSingleYearState ? 1 : 2)}%`;
              }
              return `${context.dataset.label}: ${formatRupiah(context.parsed.y)}`;
            }
          }
        }
      },
      scales: {
        x: { title: { display: true, text: 'Tahun Survei' } },
        y: {
          beginAtZero: true,
          title: { display: true, text: 'Total Pangan (Rp/minggu)' },
          ticks: { callback: (v) => formatRupiah(v, true) }
        },
        y1: {
          beginAtZero: false,
          position: 'right',
          grid: { drawOnChartArea: false },
          title: { display: true, text: 'Pertumbuhan YoY (%)' },
          ticks: { callback: (v) => `${v}%` }
        }
      }
    })
  });
}

function updateDynamicHeadings(data) {
  const lineTitle = document.querySelector('#chart-line h2');
  const lineNote = document.querySelector('#chart-line .chart-note');
  const stackedTitle = document.querySelector('#chart-stacked h2');
  const stackedNote = document.querySelector('#chart-stacked .chart-note');
  const mixedTitle = document.querySelector('#chart-mixed h2');
  const mixedNote = document.querySelector('#chart-mixed .chart-note');

  if (data.isSingleYear) {
    const yr = data.years[0];
    lineTitle.textContent = `Profil Pengeluaran Menurut Golongan (${yr})`;
    lineNote.textContent = `Perbandingan pengeluaran pangan Perkotaan vs Perdesaan lintas kelas ekonomi pada tahun ${yr}.`;
    stackedTitle.textContent = `Komposisi Komoditas per Golongan (${yr})`;
    stackedNote.textContent = `Perubahan struktur komoditas dari kelas pengeluaran terendah ke tertinggi pada tahun ${yr}.`;
    mixedTitle.textContent = `Total Pangan & Porsi Makanan Jadi (${yr})`;
    mixedNote.textContent = `Perbandingan total pengeluaran pangan (batang) dan porsi Makanan & Minuman Jadi (garis %) tahun ${yr}.`;
  } else {
    lineTitle.textContent = 'Tren Pengeluaran Pangan Perkotaan vs Perdesaan';
    lineNote.textContent = 'Perbandingan rata-rata total pengeluaran makanan per kapita seminggu (Rp).';
    stackedTitle.textContent = 'Komposisi Pengeluaran Komoditas per Tahun';
    stackedNote.textContent = 'Susunan kontribusi 4 komoditas terbesar dan komoditas lainnya dari waktu ke waktu.';
    mixedTitle.textContent = 'Total Pengeluaran dan Laju Pertumbuhan';
    mixedNote.textContent = 'Perbandingan nilai total pengeluaran pangan (batang) dan laju pertumbuhan tahunan YoY (garis %).';
  }
}

function updateStats(data) {
  const totalEl = document.querySelector('#statTotal');
  const totalNoteEl = document.querySelector('#statTotalNote');
  const avgEl = document.querySelector('#statAverage');
  const avgNoteEl = document.querySelector('#statAverageNote');
  const topCatEl = document.querySelector('#statTopCategory');
  const topValEl = document.querySelector('#statTopValue');

  if (!data.totalFiltered.length) {
    countUp(totalEl, 0, { prefix: 'Rp ' });
    totalNoteEl.textContent = 'Data tidak tersedia untuk kombinasi golongan & tahun ini';
    countUp(avgEl, 0, { prefix: 'Rp ' });
    avgNoteEl.textContent = '-';
    topCatEl.textContent = '-';
    topValEl.textContent = 'Pilih golongan pengeluaran lain';
    return;
  }

  const avgTotal = Math.round(mean(data.totalFiltered.map((r) => r.v)));
  countUp(totalEl, avgTotal, { prefix: 'Rp ' });
  totalNoteEl.textContent = `${BRACKET_SHORT_LABELS[data.golongan]} · ${periodDescription(data.years)}`;

  const topCommodity = data.komoditasStats[0];
  const sumCommodities = data.komoditasStats.reduce((acc, item) => acc + item.avgSelected, 0);
  const topShare = sumCommodities > 0 ? (topCommodity.avgSelected / sumCommodities) * 100 : 0;

  countUp(avgEl, Math.round(topCommodity.avgSelected), { prefix: 'Rp ' });
  avgNoteEl.textContent = `${topCommodity.label} (${formatNumber(topShare, 1)}% dari total)`;

  if (wilayahFilter.value === 'all' && data.totalUrbanAvg > 0 && data.totalRuralAvg > 0) {
    const gapPct = ((data.totalUrbanAvg - data.totalRuralAvg) / data.totalRuralAvg) * 100;
    const higher = gapPct >= 0 ? 'Perkotaan' : 'Perdesaan';
    topCatEl.textContent = `${higher} (${gapPct >= 0 ? '+' : ''}${formatNumber(gapPct, 1)}%)`;
    topValEl.textContent = `Kota ${formatRupiah(data.totalUrbanAvg)} vs Desa ${formatRupiah(data.totalRuralAvg)}`;
  } else {
    const secondCommodity = data.komoditasStats[1];
    topCatEl.textContent = wilayahFilter.value;
    topValEl.textContent = secondCommodity
      ? `Komoditas #2: ${secondCommodity.label} (${formatRupiah(secondCommodity.avgSelected)})`
      : formatRupiah(avgTotal);
  }
}

function updateTable(data) {
  const sumAll = data.komoditasStats.reduce((acc, item) => acc + item.avgSelected, 0);
  tableRows = data.komoditasStats.map((item) => ({
    commodity: item.label,
    avgSelected: Math.round(item.avgSelected),
    urban: Math.round(item.urban),
    rural: Math.round(item.rural),
    maxVal: Math.round(item.maxVal),
    share: sumAll > 0 ? (item.avgSelected / sumAll) * 100 : 0,
    hasData: item.hasData
  }));
  renderTable();
}

function updateSortIndicators() {
  document.querySelectorAll('[data-sort]').forEach((button) => {
    const isSorted = button.dataset.sort === sortState.key;
    button.classList.toggle('is-sorted', isSorted);
    if (isSorted) {
      button.dataset.dir = sortState.direction === 1 ? 'asc' : 'desc';
    } else {
      delete button.dataset.dir;
    }
  });
}

function renderTable() {
  const rows = [...tableRows].sort((a, b) => {
    const left = a[sortState.key];
    const right = b[sortState.key];
    if (typeof left === 'string') return left.localeCompare(right, 'id') * sortState.direction;
    return (left - right) * sortState.direction;
  });

  document.querySelector('#verificationTableBody').innerHTML = rows.map((row) => `
    <tr>
      <td>${row.commodity}</td>
      <td>${row.hasData ? formatRupiah(row.avgSelected) : '-'}</td>
      <td>${row.urban > 0 ? formatRupiah(row.urban) : '-'}</td>
      <td>${row.rural > 0 ? formatRupiah(row.rural) : '-'}</td>
      <td>${row.hasData ? formatRupiah(row.maxVal) : '-'}</td>
      <td>${formatNumber(row.share, 1)}%</td>
    </tr>
  `).join('');

  updateSortIndicators();
}

function renderDoughnutSide() {
  const legendEl = document.querySelector('#doughnutLegend');
  const totalEl = document.querySelector('#doughnutTotalText');
  if (!legendEl || !totalEl || !charts.doughnut) return;

  const visibleTotal = doughnutSlices.reduce(
    (acc, slice, idx) => (charts.doughnut.getDataVisibility(idx) ? acc + slice.value : acc),
    0
  );

  totalEl.textContent = formatRupiah(visibleTotal, true);

  legendEl.innerHTML = doughnutSlices.map((slice, idx) => {
    const isVisible = charts.doughnut.getDataVisibility(idx);
    const pct = isVisible && visibleTotal > 0 ? (slice.value / visibleTotal) * 100 : 0;
    return `
      <li>
        <button type="button" class="doughnut-legend-item${isVisible ? '' : ' is-hidden'}" data-slice-index="${idx}" aria-pressed="${!isVisible}">
          <span class="legend-label-wrap">
            <span class="legend-swatch" style="background:${slice.color}"></span>
            <span class="legend-name">${slice.label}</span>
          </span>
          <span class="legend-pct">${formatNumber(pct, 1)}%</span>
        </button>
      </li>
    `;
  }).join('');
}

function updateCharts() {
  const data = buildFilteredData();
  const theme = getChartTheme();
  currentAxisTooltipTitles = data.tooltipTitles;
  isSingleYearState = data.isSingleYear;
  updateDynamicHeadings(data);

  // 01. Line Chart: Tren Perkotaan vs Perdesaan
  charts.line.data.labels = data.bucketLabels;
  charts.line.data.datasets = data.lineSeries.map((series) => {
    const color = series.wilayah === 'Perkotaan' ? theme.palette[0] : theme.palette[2];
    return {
      label: series.wilayah,
      data: series.values,
      borderColor: color,
      backgroundColor: color,
      borderWidth: 2.5,
      pointRadius: 3.5,
      pointHoverRadius: 6,
      tension: 0.25,
      spanGaps: true,
      fill: false
    };
  });
  applyTimeAxisConfig(charts.line, data.xAxisTitle, data.isSingleYear);
  applyThemeToChart(charts.line);
  charts.line.update();

  // 02. Horizontal Bar Chart: Ranking 14 Komoditas
  charts.bar.data.labels = data.komoditasStats.map((item) => item.label);
  charts.bar.data.datasets = [{
    label: 'Pengeluaran Rata-rata',
    data: data.komoditasStats.map((item) => Math.round(item.avgSelected)),
    backgroundColor: data.komoditasStats.map((_, idx) =>
      idx < 4 ? theme.palette[idx] : theme.palette[4]
    ),
    borderRadius: 4
  }];
  applyThemeToChart(charts.bar);
  charts.bar.update();

  // 03. Doughnut Chart: Maksimal 5 irisan (Top 4 + Lainnya gabungan 10 komoditas)
  doughnutSlices = [
    ...data.komoditasStats.slice(0, 4).map((item, idx) => ({
      label: item.label,
      value: Math.round(item.avgSelected),
      color: theme.palette[idx]
    })),
    {
      label: 'Lainnya (10 komoditas)',
      value: Math.round(data.othersSum),
      color: theme.palette[4]
    }
  ];
  charts.doughnut.data.labels = doughnutSlices.map((s) => s.label);
  charts.doughnut.data.datasets = [{
    label: 'Proporsi Pengeluaran',
    data: doughnutSlices.map((s) => s.value),
    backgroundColor: doughnutSlices.map((s) => s.color),
    borderWidth: 2,
    borderColor: isDarkMode() ? '#1c1f24' : '#ffffff'
  }];
  doughnutSlices.forEach((_, idx) => {
    if (!charts.doughnut.getDataVisibility(idx)) {
      charts.doughnut.toggleDataVisibility(idx);
    }
  });
  applyThemeToChart(charts.doughnut);
  charts.doughnut.update();
  renderDoughnutSide();

  // 04. Scatter Plot: Perdesaan (X) vs Perkotaan (Y)
  charts.scatter.data.datasets = SCATTER_GROUP_KEYS.map((grp, idx) => ({
    label: grp,
    data: data.scatterByGroup[grp],
    backgroundColor: theme.palette[idx],
    pointRadius: 4.5,
    pointHoverRadius: 7
  }));
  applyThemeToChart(charts.scatter);
  charts.scatter.update();

  // 05. Stacked Bar: Komposisi Top 4 + Lainnya
  charts.stacked.data.labels = data.bucketLabels;
  charts.stacked.data.datasets = data.stackedSeries.map((series, idx) => ({
    label: series.label,
    data: series.values,
    backgroundColor: theme.palette[idx],
    maxBarThickness: 42
  }));
  applyTimeAxisConfig(charts.stacked, data.xAxisTitle, data.isSingleYear);
  applyThemeToChart(charts.stacked);
  charts.stacked.update();

  // 06. Mixed Bar & Line: Total Pangan + YoY (%) atau Porsi Makanan Jadi (%)
  const mixedY1Scale = charts.mixed.options.scales.y1;
  if (mixedY1Scale && mixedY1Scale.title) {
    mixedY1Scale.title.text = data.isSingleYear
      ? 'Porsi Makanan Jadi (%)'
      : 'Pertumbuhan YoY (%)';
  }
  const nonNullCount = data.mixedSecondaryLine.filter((v) => v !== null).length;
  charts.mixed.data.labels = data.bucketLabels;
  charts.mixed.data.datasets = [
    {
      type: 'line',
      label: data.isSingleYear ? 'Porsi Makanan & Minuman Jadi (%)' : 'Pertumbuhan Tahunan / YoY (%)',
      data: data.mixedSecondaryLine,
      borderColor: theme.palette[5],
      backgroundColor: theme.palette[5],
      borderWidth: 2.8,
      pointRadius: nonNullCount <= 2 ? 4.5 : 3.8,
      pointHoverRadius: 6,
      tension: 0.25,
      spanGaps: true,
      order: 1,
      yAxisID: 'y1'
    },
    {
      type: 'bar',
      label: 'Total Pengeluaran Pangan (Rp)',
      data: data.mixedTotals,
      backgroundColor: theme.palette[0],
      borderRadius: 6,
      maxBarThickness: 42,
      order: 2,
      yAxisID: 'y'
    }
  ];
  applyTimeAxisConfig(charts.mixed, data.xAxisTitle, data.isSingleYear);
  applyThemeToChart(charts.mixed);
  charts.mixed.update();

  updateStats(data);
  updateTable(data);
}

function csvEscape(value) {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function downloadCsv() {
  const header = 'komoditas,rata_rata_terfilter_rp,perkotaan_rp,perdesaan_rp,nilai_tertinggi_rp,proporsi_persen';
  const lines = tableRows.map((row) =>
    [
      csvEscape(row.commodity),
      row.avgSelected,
      row.urban,
      row.rural,
      row.maxVal,
      row.share.toFixed(1)
    ].join(',')
  );
  const blob = new Blob([[header, ...lines].join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'data-konsumsi-pangan-jateng.csv';
  link.click();
  URL.revokeObjectURL(url);
}

function setupShellAndNavigation() {
  const shell = document.querySelector('#appShell');
  const sidebar = document.querySelector('#sidebar');
  const backdrop = document.querySelector('#drawerBackdrop');
  const menuButton = document.querySelector('#menuButton');
  const collapseButton = document.querySelector('#collapseButton');
  const collapseIcon = collapseButton.querySelector('.collapse-icon');
  const links = [...document.querySelectorAll('.side-nav a')];

  function closeDrawer() {
    sidebar.classList.remove('is-open');
    backdrop.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
  }

  function setActive(link) {
    links.forEach((item) => {
      const isActive = item === link;
      item.classList.toggle('is-active', isActive);
      if (isActive) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });
  }

  links.forEach((link) => {
    link.addEventListener('click', () => {
      setActive(link);
      closeDrawer();
    });
  });

  const current = links.find((link) => link.getAttribute('href') === window.location.hash);
  if (current) setActive(current);

  collapseButton.addEventListener('click', () => {
    const isCollapsed = shell.classList.toggle('sidebar-collapsed');
    if (collapseIcon) collapseIcon.textContent = isCollapsed ? '›' : '‹';
    collapseButton.setAttribute('aria-label', isCollapsed ? 'Lebarkan sidebar' : 'Ciutkan sidebar');
  });

  menuButton.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('is-open');
    backdrop.hidden = !isOpen;
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeDrawer();
  });

  const themeButton = document.querySelector('#themeButton');
  themeButton.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    themeButton.textContent = isDark ? 'Mode Terang' : 'Mode Gelap';
    themeButton.setAttribute('aria-pressed', String(isDark));
    updateCharts();
  });
}

wilayahFilter.addEventListener('change', updateCharts);
golonganFilter.addEventListener('change', updateCharts);
periodFilter.addEventListener('change', updateCharts);
document.querySelector('#resetFilterButton').addEventListener('click', () => {
  wilayahFilter.value = 'all';
  golonganFilter.value = 'Rata-Rata per Kapita';
  periodFilter.value = 'all';
  updateCharts();
});
document.querySelector('#downloadCsvButton').addEventListener('click', downloadCsv);
document.querySelector('#doughnutLegend').addEventListener('click', (event) => {
  const button = event.target.closest('[data-slice-index]');
  if (!button || !charts.doughnut) return;
  const idx = Number(button.dataset.sliceIndex);
  charts.doughnut.toggleDataVisibility(idx);
  charts.doughnut.update();
  renderDoughnutSide();
});
document.querySelectorAll('[data-sort]').forEach((button) => {
  button.addEventListener('click', () => {
    const key = button.dataset.sort;
    if (sortState.key === key) sortState.direction *= -1;
    else sortState = { key, direction: key === 'commodity' ? 1 : -1 };
    renderTable();
  });
});

setupShellAndNavigation();
createCharts();
updateCharts();
