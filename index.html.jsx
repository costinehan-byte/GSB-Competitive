import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Search, X, ArrowUpDown, AlertTriangle, MapPin,
  ChevronRight, Users, Banknote, Plus, Minus, LocateFixed
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RTooltip,
  ResponsiveContainer, Cell
} from "recharts";

/* ============================== DATA ============================== */
const USD_RATE = 17800;

const SCHOOLS = [
  {
    "name": "Green School Bali",
    "tier": "gsb",
    "tierLabel": "Subject School",
    "area": "Sibang Kaja, Abiansemal (Badung)",
    "address": "Jl. Raya Sibang Kaja, Banjar Saren, Sibang Kaja, Kec. Abiansemal, Kabupaten Badung, Bali 80352",
    "curriculum": "International / progressive, project- & sustainability-based; Green School Diploma (IB-aligned) senior programme",
    "language": "English (Bahasa Indonesia, Spanish, French taught)",
    "grades": "Pre-K – Grade 12 (Ages 3–18)",
    "enrollment": "~500 (40+ nationalities; incl. ~30 on Local Scholarship Programme)",
    "feeLow": 177800000,
    "feeHigh": 319030000,
    "feeYear": "2025/26",
    "founded": "2008",
    "driveMin": 44,
    "roadKm": 17.8,
    "notes": "Subject school (own reference row). WASC-accredited; consistently reports a significant waiting list.",
    "lat": -8.5667825,
    "lon": 115.2136014
  },
  {
    "name": "Bali Island School (BIS)",
    "tier": "tier1",
    "tierLabel": "Tier 1 – Direct",
    "area": "Sanur, Denpasar Selatan",
    "address": "Jl. Danau Buyan IV No.15, Sanur Kaja, Denpasar Selatan, Kota Denpasar, Bali 80227",
    "curriculum": "Full IB continuum: PYP, MYP, DP — only school in Bali authorised for the complete IB continuum from age 3",
    "language": "English",
    "grades": "Preschool – Grade 12 (Ages 3–18)",
    "enrollment": "~300+ (last published estimate; not recently updated); 40+ nationalities",
    "feeLow": 72252000,
    "feeHigh": 302388000,
    "feeYear": "2025/26",
    "founded": "1986 (as Bali International School; renamed 2014)",
    "driveMin": 55,
    "roadKm": 18.4,
    "notes": "Bali's longest-established international school; full IB continuum is its key differentiator vs. CCS/GSB (DP only).",
    "lat": -8.6793212,
    "lon": 115.2569951
  },
  {
    "name": "Canggu Community School (CCS)",
    "tier": "tier1",
    "tierLabel": "Tier 1 – Direct",
    "area": "Tibubeneng/Berawa, Kuta Utara (Badung)",
    "address": "Jl. Subak Sari, Banjar Tegal Gundul, Tibubeneng, Kec. Kuta Utara, Kabupaten Badung, Bali 80361",
    "curriculum": "British National Curriculum (EY–Y9) → Cambridge IGCSE (Y10–11) → IB Diploma Programme (Y12–13); Indonesian National Curriculum integrated (SPK school)",
    "language": "English (+ Indonesian, Spanish, French)",
    "grades": "Early Years – Year 13 (Ages 3–18/19)",
    "enrollment": "~630–650 (43+ nationalities) — largest full-pathway school in the immediate Canggu catchment",
    "feeLow": 139000000,
    "feeHigh": 295500000,
    "feeYear": "2025/26",
    "founded": "2001 (opened with 10 students)",
    "driveMin": 7,
    "roadKm": 2.2,
    "notes": "Closest full-pathway competitor to Green School Bali's core Canggu/Berawa family base; CIS & WASC accredited; 2025 DP average 32pts.",
    "lat": -8.6628815,
    "lon": 115.1481005
  },
  {
    "name": "Dyatmika School",
    "tier": "tier1",
    "tierLabel": "Tier 1 – Direct",
    "area": "Kesiman Kertalangu, Denpasar Timur",
    "address": "Banjar Tangtu, Jl. Pucuk Bang, Kesiman Kertalangu, Kec. Denpasar Timur, Kota Denpasar, Bali 80237",
    "curriculum": "Cambridge International (Primary Prep → IGCSE → A-Level); bilingual Indonesian/English in Early Years & Primary",
    "language": "English (bilingual EN/ID in early grades)",
    "grades": "Primary Prep – Class 12 (Ages 3–18)",
    "enrollment": "775 (2024/25) — largest enrollment in the landscape; 44 nationalities (Indonesian ~45%, British ~11%, Australian ~8%, American ~5%, Dutch ~5%, Japanese ~4%)",
    "feeLow": 47620000,
    "feeHigh": 147293000,
    "feeYear": "2025/26",
    "founded": "n/a",
    "driveMin": 58,
    "roadKm": 19.4,
    "notes": "Largest school in Bali by enrollment and lowest fee among full-pathway Tier 1 competitors — the primary value/scale threat.",
    "lat": -8.6519372,
    "lon": 115.265773
  },
  {
    "name": "Gandhi Memorial Intercontinental School (GMIS Bali)",
    "tier": "tier1",
    "tierLabel": "Tier 1 – Direct",
    "area": "Renon, Denpasar Selatan",
    "address": "Jl. Tukad Penet No.8A, Renon, Denpasar Selatan, Kota Denpasar, Bali 80235",
    "curriculum": "IB PYP, MYP & DP + Cambridge IGCSE/ICE dual pathway; IBCP also offered",
    "language": "English (French, Mandarin, Hindi, Indonesian as additional languages)",
    "grades": "Nursery – Grade 12 (Ages 3–18)",
    "enrollment": "~500 (30+ nationalities)",
    "feeLow": 76000000,
    "feeHigh": 177000000,
    "feeYear": "2026/27",
    "founded": "Part of Gandhi Group since 2007",
    "driveMin": 49,
    "roadKm": 16.5,
    "notes": "Positions as an affordable full-IB-continuum alternative — undercuts BIS/CCS/GSB materially on fees while offering PYP-MYP-DP.",
    "lat": -8.675178,
    "lon": 115.244384
  },
  {
    "name": "Australian Independent School Bali (AIS)",
    "tier": "tier1",
    "tierLabel": "Tier 1 – Direct",
    "area": "Pemecutan, Denpasar Barat",
    "address": "Jl. Imam Bonjol No.458a, Pemecutan Klod, Kec. Denpasar Barat, Kota Denpasar, Bali 80119",
    "curriculum": "Australian Curriculum (ACARA, Foundation–Y10) + IB Diploma Programme, IB Courses, School-Based or Hybrid pathway in Y11–12",
    "language": "English",
    "grades": "Preschool – Year 12 (Ages 3–18)",
    "enrollment": "Not publicly disclosed",
    "feeLow": 82330000,
    "feeHigh": 253520000,
    "feeYear": "2025/26",
    "founded": "2018 (Bali campus; AIS Indonesia network est. 1996)",
    "driveMin": 29,
    "roadKm": 9.6,
    "notes": "IB World School (DP) with an Australian-curriculum core; CIS accredited; NAPLAN participant.",
    "lat": -8.6979127,
    "lon": 115.1839679
  },
  {
    "name": "ACS Bali",
    "tier": "tier1",
    "tierLabel": "Tier 1 – Direct (new entrant)",
    "area": "Kura Kura Bali SEZ, Serangan, Denpasar Selatan",
    "address": "KEK Kura Kura Bali, Jl. Tides Way No.16, Serangan, Denpasar Selatan, Kota Denpasar, Bali 80229",
    "curriculum": "Cambridge International (Grades 1–10) → IB Diploma Programme (Grades 11–12); Methodist heritage/values; House system (Oldham/Thoburn)",
    "language": "English",
    "grades": "Grades 1–8 operating 2026/27, expanding one grade/year toward Grade 12 (target ages ~6–18)",
    "enrollment": "New school (opened AY2025/26 as 'foundation' cohort); enrollment not disclosed, currently small but built on a 4.8-hectare purpose-built campus with room to scale",
    "feeLow": 230000000,
    "feeHigh": 280000000,
    "feeYear": "2026/27 (Grades 1–6 to 9–10; excl. Rp25m capital levy + Rp25m learning-materials + Rp10m application fee)",
    "founded": "2025 (opened for 2025/26 AY)",
    "driveMin": 48,
    "roadKm": 19.2,
    "notes": "HIGHEST-THREAT new entrant: backed by the ACS Singapore/Jakarta network, sited inside the large-scale Kura Kura Bali eco-development (mangrove/marine setting), and priced at or above CCS — targets the same premium family segment as GSB.",
    "lat": -8.7378955,
    "lon": 115.2341066
  },
  {
    "name": "Taman Rama Intercultural School",
    "tier": "tier1",
    "tierLabel": "Tier 1 – Direct",
    "area": "Ubung Kaja, Denpasar Utara",
    "address": "Jl. Cokroaminoto No.382a, Ubung Kaja, Kec. Denpasar Utara, Kota Denpasar, Bali 80116",
    "curriculum": "Cambridge International: Primary → Lower Secondary → IGCSE → AS/A-Level; Indonesian national exams also sat (SPK/national-plus)",
    "language": "English (French, Mandarin, Japanese, Indonesian taught)",
    "grades": "Preschool (Toddler–K2) – Year 12 (Ages 2–18)",
    "enrollment": "Not publicly disclosed",
    "feeLow": null,
    "feeHigh": null,
    "feeYear": "Not publicly published (confirmed via school profile — fee schedule not released)",
    "founded": "1999 (Cambridge-registered since 2003)",
    "driveMin": 33,
    "roadKm": 10.9,
    "notes": "One of Bali's oldest national-plus/Cambridge schools; sister school to Asian Intercultural School Bali (Taman Mahatma Group).",
    "lat": -8.6205412,
    "lon": 115.1987835
  },
  {
    "name": "Regents School Bali",
    "tier": "tier2",
    "tierLabel": "Tier 2",
    "area": "Renon / Sumerta, Denpasar Timur (3 campuses)",
    "address": "Preschool: Jl. Dewi Madri / Waribang; Primary: Jl. Badak Agung No.23X, Sumerta Kelod; Secondary: Jl. Waribang No.20–28, Kesiman Petilan, Denpasar Timur, Bali 80235",
    "curriculum": "Cambridge (Primary → Lower Secondary → IGCSE → AS/A-Level) blended with Indonesian Diknas syllabus",
    "language": "English (Indonesian, Mandarin taught)",
    "grades": "Ages 2–17 (Preschool – A-Level/Grade 12 equivalent)",
    "enrollment": "Not publicly disclosed",
    "feeLow": null,
    "feeHigh": null,
    "feeYear": "Does not publish fees (admission fee ~Rp16m + Rp1.25m registration reported)",
    "founded": "n/a",
    "driveMin": 43,
    "roadKm": 14.2,
    "notes": "Secondary campus BAN-SM accredited Grade A; three-campus model split by stage.",
    "lat": -8.66367,
    "lon": 115.230264
  },
  {
    "name": "Sanur Independent School",
    "tier": "tier2",
    "tierLabel": "Tier 2",
    "area": "Sanur Kaja, Denpasar Selatan",
    "address": "Jl. Tukad Nyali No.35A-B, Sanur Kaja, Denpasar Selatan, Kota Denpasar, Bali 80266",
    "curriculum": "British",
    "language": "English",
    "grades": "Ages 2–15",
    "enrollment": "Not publicly disclosed",
    "feeLow": 22300000,
    "feeHigh": 78200000,
    "feeYear": "2025/26",
    "founded": "n/a",
    "driveMin": 53,
    "roadKm": 17.6,
    "notes": "Notably low-cost positioning relative to other Sanur/Denpasar schools.",
    "lat": -8.6786881,
    "lon": 115.2515392
  },
  {
    "name": "The British School of Bali (BSB)",
    "tier": "tier2",
    "tierLabel": "Tier 2 (expanding — watch)",
    "area": "Tegallalang, Ubud (Gianyar)",
    "address": "Jl. Sri Wedari No.24, Tegallalang, Kecamatan Ubud, Kabupaten Gianyar, Bali 80571",
    "curriculum": "English National Curriculum + STEAM/outdoor learning; Yale RULER programme",
    "language": "English",
    "grades": "Pre-Nursery – Year 6 currently; Year 7 opens Aug 2026, plans to extend to Year 13",
    "enrollment": "Not publicly disclosed (young, growing school)",
    "feeLow": 230000000,
    "feeHigh": 240000000,
    "feeYear": "2026/27",
    "founded": "n/a",
    "driveMin": 81,
    "roadKm": 32.6,
    "notes": "Fee level unusually high for a Primary-only school — signals premium positioning ahead of secondary expansion; worth monitoring as it builds out to Y13.",
    "lat": -8.483813,
    "lon": 115.2684169
  },
  {
    "name": "ProEd Global School (Umalas + Nuanu campuses)",
    "tier": "tier2",
    "tierLabel": "Tier 2",
    "area": "Umalas (Kuta Utara) & Nuanu Creative City (Tabanan)",
    "address": "Umalas: Banjar Anyar Umalas, Jl. Bumbak Dauh, Kerobokan Kelod, Kuta Utara, Badung; Nuanu: Beraban, Kediri, Tabanan Regency",
    "curriculum": "British (Edexcel, IGCSE, A-Levels); dedicated SEN support incl. on-site therapists",
    "language": "English",
    "grades": "Ages 3–19",
    "enrollment": "Not publicly disclosed",
    "feeLow": 88000000,
    "feeHigh": 210000000,
    "feeYear": "2025/26",
    "founded": "n/a",
    "driveMin": 8,
    "roadKm": 2.3,
    "notes": "Two campuses; strong SEN/inclusion positioning; Umalas campus sits inside the Canggu catchment.",
    "lat": -8.6604927,
    "lon": 115.1500209
  },
  {
    "name": "Lycée Français de Bali",
    "tier": "tier2",
    "tierLabel": "Tier 2 (niche – Francophone)",
    "area": "Umalas, Kuta Utara (Badung)",
    "address": "Jalan Umalas Kauh No.76, Kerobokan Kelod, Kec. Kuta Utara, Kabupaten Badung, Bali 80361",
    "curriculum": "French national curriculum (AEFE network); accredited by French Ministry of Education, supervised by French Embassy",
    "language": "French",
    "grades": "Ages 2–18",
    "enrollment": "Not publicly disclosed",
    "feeLow": 58900000,
    "feeHigh": 156900000,
    "feeYear": "2026/27",
    "founded": "1991",
    "driveMin": 12,
    "roadKm": 3.6,
    "notes": "Only French-medium school in Bali — captures Francophone families who would otherwise consider GSB/CCS/BIS.",
    "lat": -8.6692663,
    "lon": 115.1555714
  },
  {
    "name": "Montessori School Bali",
    "tier": "tier2",
    "tierLabel": "Tier 2",
    "area": "Tibubeneng/Berawa, Kuta Utara (Badung)",
    "address": "Jl. Raya Semat No.66, Tibubeneng, Kec. Kuta Utara, Kabupaten Badung, Bali 80361",
    "curriculum": "Authentic Montessori (3-year cycle programmes)",
    "language": "English",
    "grades": "Ages 1–15 (6 weeks–15 years)",
    "enrollment": "Not publicly disclosed",
    "feeLow": 145449000,
    "feeHigh": 194647580,
    "feeYear": "2025/26",
    "founded": "1998",
    "driveMin": 2,
    "roadKm": 0.7,
    "notes": "Premium Montessori pricing; located directly in the Canggu/Berawa catchment — closest competitor by distance.",
    "lat": -8.6550875,
    "lon": 115.1397801
  },
  {
    "name": "Sunrise School Bali",
    "tier": "tier2",
    "tierLabel": "Tier 2",
    "area": "Kerobokan, Kuta Utara (Badung)",
    "address": "Jalan Merthasari, Banjar Pengubengan Kauh, Kerobokan, Kerobokan Kelod, Kuta Utara, Badung, Bali 80361",
    "curriculum": "International Early Years Curriculum (IEYC) & International Primary Curriculum (IPC)",
    "language": "English",
    "grades": "Ages 2–14",
    "enrollment": "Not publicly disclosed",
    "feeLow": 55700000,
    "feeHigh": 126500000,
    "feeYear": "2025/26",
    "founded": "n/a",
    "driveMin": 20,
    "roadKm": 5.9,
    "notes": "Thematic, inquiry-based model; primary-years only (no secondary).",
    "lat": -8.668533,
    "lon": 115.172767
  },
  {
    "name": "Uluwatu School",
    "tier": "tier2",
    "tierLabel": "Tier 2",
    "area": "Pecatu, Kuta Selatan (Badung / Uluwatu)",
    "address": "Jl. Belimbing Sari No.13x, Pecatu, Kec. Kuta Selatan, Kabupaten Badung, Bali 80361",
    "curriculum": "International, inquiry-led, place-based; “ocean literacy” focus",
    "language": "English",
    "grades": "Ages 6–14",
    "enrollment": "Not publicly disclosed",
    "feeLow": 148800000,
    "feeHigh": 180000000,
    "feeYear": "2026/27",
    "founded": "n/a",
    "driveMin": 68,
    "roadKm": 27.4,
    "notes": "Serves the fast-growing Uluwatu/Bukit expat family segment — a catchment largely outside GSB/CCS's natural pull.",
    "lat": -8.8383567,
    "lon": 115.1369104
  },
  {
    "name": "Santosa Intercultural School",
    "tier": "tier2",
    "tierLabel": "Tier 2",
    "area": "Renon, Denpasar Selatan",
    "address": "Jl. Tukad Badung No.88, Renon, Denpasar Selatan, Kota Denpasar, Bali 80226",
    "curriculum": "British",
    "language": "English",
    "grades": "Ages 3–18",
    "enrollment": "Not publicly disclosed",
    "feeLow": null,
    "feeHigh": null,
    "feeYear": "Does not publish fees",
    "founded": "n/a",
    "driveMin": 48,
    "roadKm": 16.0,
    "notes": "Character/life-skills positioning alongside academics.",
    "lat": -8.6890703,
    "lon": 115.2377569
  },
  {
    "name": "Asian Intercultural School Bali",
    "tier": "tier2",
    "tierLabel": "Tier 2",
    "area": "Jimbaran, Kuta Selatan (Badung)",
    "address": "Perumahan Puri Gading, Jl. Puri Gading Raya, Jimbaran, Kec. Kuta Selatan, Kabupaten Badung, Bali 80361",
    "curriculum": "Cambridge International (British)",
    "language": "English",
    "grades": "Ages 5–16",
    "enrollment": "Not publicly disclosed",
    "feeLow": null,
    "feeHigh": null,
    "feeYear": "Does not publish fees",
    "founded": "n/a",
    "driveMin": 55,
    "roadKm": 21.8,
    "notes": "Sister school to Taman Rama (Taman Mahatma Group); serves the Jimbaran/Bukit catchment.",
    "lat": -8.8009133,
    "lon": 115.1460987
  },
  {
    "name": "Bhumi Bali School",
    "tier": "tier2",
    "tierLabel": "Tier 2",
    "area": "Kerobokan, Kuta Utara (Badung)",
    "address": "Jl. Raya Kedampang Gg. Madya, Kerobokan, Kec. Kuta Utara, Kabupaten Badung, Bali 80117",
    "curriculum": "British (Cambridge guidelines)",
    "language": "English",
    "grades": "Ages 3–12",
    "enrollment": "Not publicly disclosed",
    "feeLow": 65500000,
    "feeHigh": 127500000,
    "feeYear": "2025/26",
    "founded": "n/a",
    "driveMin": 20,
    "roadKm": 5.9,
    "notes": "Small class sizes / high-attention positioning; primary-years only, inside Canggu catchment.",
    "lat": -8.6635223,
    "lon": 115.1740843
  },
  {
    "name": "Sekolah Stella Mundi",
    "tier": "tier2",
    "tierLabel": "Tier 2",
    "area": "Renon, Denpasar Selatan",
    "address": "Jalan Tukad Badung IXA No.12, Renon, Denpasar Selatan, Kota Denpasar, Bali 80226",
    "curriculum": "British (Cambridge-certified)",
    "language": "English",
    "grades": "Ages 2–15",
    "enrollment": "Not publicly disclosed",
    "feeLow": 29220000,
    "feeHigh": 75000000,
    "feeYear": "2025/26",
    "founded": "n/a",
    "driveMin": 48,
    "roadKm": 15.9,
    "notes": "Play-based/progressive approach; small classes; primary-years focus.",
    "lat": -8.6836571,
    "lon": 115.2385234
  },
  {
    "name": "Trihita Alam Eco School",
    "tier": "tier2",
    "tierLabel": "Tier 2/3",
    "area": "Sidakarya, Denpasar Selatan",
    "address": "Jl. Tukad Badung XXV No.80-88, Sidakarya, Denpasar Selatan, Kota Denpasar, Bali 80224",
    "curriculum": "Play-based, secular, independent",
    "language": "English",
    "grades": "Ages 2–18",
    "enrollment": "Not publicly disclosed",
    "feeLow": null,
    "feeHigh": null,
    "feeYear": "Does not publish fees",
    "founded": "n/a",
    "driveMin": 51,
    "roadKm": 16.8,
    "notes": "Eco/nature-play positioning.",
    "lat": -8.6968994,
    "lon": 115.2407376
  },
  {
    "name": "Bilingual Community School (BCS Bali)",
    "tier": "tier2",
    "tierLabel": "Tier 2/3",
    "area": "Kerobokan, Kuta Utara (Badung)",
    "address": "Jl. Raya Kedampang Gg. BCS No.1, Kerobokan, Kec. Kuta Utara, Kabupaten Badung, Bali 80361",
    "curriculum": "British + Indonesian",
    "language": "English, Indonesian",
    "grades": "Ages 1–12",
    "enrollment": "Not publicly disclosed",
    "feeLow": 54000000,
    "feeHigh": 66600000,
    "feeYear": "2026/27",
    "founded": "n/a",
    "driveMin": 18,
    "roadKm": 5.5,
    "notes": "Low-cost bilingual option inside the Canggu catchment; primary-years only.",
    "lat": -8.6661474,
    "lon": 115.1707658
  },
  {
    "name": "Children of the World School",
    "tier": "tier2",
    "tierLabel": "Tier 2/3",
    "area": "Dalung, Kuta Utara (Badung)",
    "address": "Jalan Muda Taki No.VI, Tegal Jaya, Dalung, Kec. Kuta Utara, Kabupaten Badung, Bali 80361",
    "curriculum": "British (formerly ABC School)",
    "language": "English",
    "grades": "Ages 2–18",
    "enrollment": "Not publicly disclosed",
    "feeLow": null,
    "feeHigh": null,
    "feeYear": "Does not publish fees",
    "founded": "2004",
    "driveMin": 20,
    "roadKm": 7.4,
    "notes": "Non-profit, family-oriented positioning.",
    "lat": -8.6313054,
    "lon": 115.1781528
  },
  {
    "name": "Grow in Kedungu",
    "tier": "tier2",
    "tierLabel": "Tier 2/3",
    "area": "Belalang/Kedungu, Kediri (Tabanan)",
    "address": "Jalan Pantai Kedungu, Belalang, Kec. Kediri, Kabupaten Tabanan, Bali 82121",
    "curriculum": "British",
    "language": "English",
    "grades": "Ages 4–12",
    "enrollment": "Not publicly disclosed",
    "feeLow": 114800000,
    "feeHigh": 139800000,
    "feeYear": "2025/26",
    "founded": "n/a",
    "driveMin": 28,
    "roadKm": 10.4,
    "notes": "Small, primary-years school in the fast-growing Kedungu/Tabanan coastal corridor.",
    "lat": -8.6012623,
    "lon": 115.0919636
  },
  {
    "name": "Marigold Community Learning",
    "tier": "tier2",
    "tierLabel": "Tier 2/3",
    "area": "Pererenan, Mengwi (Badung)",
    "address": "Jl. Raya Tumbakbayuh, Pererenan, Kec. Mengwi, Kabupaten Badung, Bali 80351",
    "curriculum": "British / play-based, whole-child",
    "language": "English",
    "grades": "Ages 3–12",
    "enrollment": "Not publicly disclosed",
    "feeLow": 81765758,
    "feeHigh": 147393000,
    "feeYear": "2025/26",
    "founded": "n/a",
    "driveMin": 14,
    "roadKm": 4.3,
    "notes": "Social-emotional-learning focus; inside the greater Canggu/Pererenan catchment.",
    "lat": -8.6275367,
    "lon": 115.1349404
  },
  {
    "name": "Skyhawk Academy",
    "tier": "tier2",
    "tierLabel": "Tier 2/3",
    "area": "Buwit, Kediri (Tabanan)",
    "address": "Jl. Buwit No.316, Buwit, Kec. Kediri, Kabupaten Tabanan, Bali 82121",
    "curriculum": "British (National Curriculum of England)",
    "language": "English",
    "grades": "Ages 4–18",
    "enrollment": "Not publicly disclosed",
    "feeLow": 81040000,
    "feeHigh": 81040000,
    "feeYear": "2026/27 (flat fee)",
    "founded": "n/a",
    "driveMin": 21,
    "roadKm": 7.6,
    "notes": "Single flat annual fee regardless of age/grade — unusual pricing model.",
    "lat": -8.6093245,
    "lon": 115.1144728
  },
  {
    "name": "Future Human School Bali",
    "tier": "tier3",
    "tierLabel": "Tier 3 – niche",
    "area": "Mas, Ubud (Gianyar)",
    "address": "Samyama Meditation Centre, Jl. Cempaka, Br. Kumbuh, Mas, Kecamatan Ubud, Kabupaten Gianyar, Bali 80571",
    "curriculum": "International / project-based; mentor model, portfolio-based (no traditional grading)",
    "language": "English",
    "grades": "Ages 9–17",
    "enrollment": "Not publicly disclosed (small, mentor-led cohort)",
    "feeLow": 178586100,
    "feeHigh": 178586100,
    "feeYear": "2025/26 (flat fee)",
    "founded": "n/a",
    "driveMin": 67,
    "roadKm": 26.6,
    "notes": "Alternative/world-schooling positioning; secondary-age only.",
    "lat": -8.5347851,
    "lon": 115.2657308
  },
  {
    "name": "Pelangi School",
    "tier": "tier3",
    "tierLabel": "Tier 3 – niche",
    "area": "Mas, Ubud (Gianyar)",
    "address": "Mas, Ubud, Gianyar Regency, Bali 80571",
    "curriculum": "International",
    "language": "English",
    "grades": "Ages 2–14",
    "enrollment": "Not publicly disclosed",
    "feeLow": 69345000,
    "feeHigh": 116725000,
    "feeYear": "2025/26",
    "founded": "2006 (parent-founded)",
    "driveMin": 66,
    "roadKm": 26.5,
    "notes": "Not-for-profit, Ubud-area alternative school.",
    "lat": -8.5367729,
    "lon": 115.2669367
  },
  {
    "name": "Spark Bali",
    "tier": "tier3",
    "tierLabel": "Tier 3 – niche",
    "area": "Sayan, Ubud (Gianyar)",
    "address": "Jl. Puskesmas, Sayan, Kecamatan Ubud, Kabupaten Gianyar, Bali 80571",
    "curriculum": "British / project-based (IGCSE, A-Level pathways)",
    "language": "English",
    "grades": "Ages 12–18",
    "enrollment": "Not publicly disclosed (small classes by design)",
    "feeLow": 105000000,
    "feeHigh": 142000000,
    "feeYear": "2025/26",
    "founded": "n/a",
    "driveMin": 69,
    "roadKm": 27.8,
    "notes": "Secondary-only, small-cohort positioning in Ubud.",
    "lat": -8.5062545,
    "lon": 115.24512
  },
  {
    "name": "Bali Earth School",
    "tier": "tier3",
    "tierLabel": "Tier 3 – niche",
    "area": "Peliatan, Ubud (Gianyar)",
    "address": "Jl. Raya Andong No.9, Peliatan, Kecamatan Ubud, Kabupaten Gianyar, Bali 80571",
    "curriculum": "SEN-focused / project-based learning",
    "language": "English",
    "grades": "Ages 4–15",
    "enrollment": "Not publicly disclosed",
    "feeLow": null,
    "feeHigh": null,
    "feeYear": "Does not publish fees",
    "founded": "n/a",
    "driveMin": 76,
    "roadKm": 30.4,
    "notes": "Holistic/nature-connection model with SEN inclusion focus.",
    "lat": -8.5056439,
    "lon": 115.2722994
  },
  {
    "name": "Empathy School International (Nature School)",
    "tier": "tier3",
    "tierLabel": "Tier 3 – niche",
    "area": "Tampaksiring (Gianyar)",
    "address": "Jl. Empathy, Pejeng Kangin, Kec. Tampaksiring, Kabupaten Gianyar, Bali 80552",
    "curriculum": "Montessori + Nature School / project-based",
    "language": "English",
    "grades": "Ages 2–14",
    "enrollment": "Not publicly disclosed",
    "feeLow": null,
    "feeHigh": null,
    "feeYear": "Does not publish fees",
    "founded": "n/a",
    "driveMin": 86,
    "roadKm": 34.5,
    "notes": "Nature-immersion Montessori hybrid, far Ubud/Tampaksiring catchment.",
    "lat": -8.4906817,
    "lon": 115.2967191
  },
  {
    "name": "Sekolah Montessori ERDKINDER Bali",
    "tier": "tier3",
    "tierLabel": "Tier 3 – niche",
    "area": "Tampaksiring (Gianyar)",
    "address": "Subak Kana, Banjar Panglan, Pejeng, Kec. Tampaksiring, Kabupaten Gianyar, Bali 80552",
    "curriculum": "Montessori",
    "language": "English",
    "grades": "Ages 3–15",
    "enrollment": "Not publicly disclosed",
    "feeLow": 69500000,
    "feeHigh": 117000000,
    "feeYear": "2025/26",
    "founded": "n/a",
    "driveMin": 82,
    "roadKm": 32.7,
    "notes": "Bio-architecture campus (rammed earth, octagon building) near central Ubud.",
    "lat": -8.5076166,
    "lon": 115.2963614
  },
  {
    "name": "Joglo Clubhouse School",
    "tier": "tier3",
    "tierLabel": "Tier 3 – niche",
    "area": "Munggu, Mengwi (Badung)",
    "address": "Jl. Raya Munggu, Munggu, Kec. Mengwi, Kabupaten Badung, Bali 80351",
    "curriculum": "International, informal / flexible-enrolment model",
    "language": "English",
    "grades": "Ages 4–11",
    "enrollment": "Not publicly disclosed (short-term/seasonal enrolments common)",
    "feeLow": 61180000,
    "feeHigh": 61180000,
    "feeYear": "2025/26 (flat fee)",
    "founded": "n/a",
    "driveMin": 14,
    "roadKm": 5.1,
    "notes": "Positioned for short-term/visiting families as well as long-term residents; not a full-pathway threat.",
    "lat": -8.6234749,
    "lon": 115.1262884
  },
  {
    "name": "Sekolah Lentera Kasih",
    "tier": "tier3",
    "tierLabel": "Tier 3 – niche",
    "area": "Kerobokan, Kuta Utara (Badung)",
    "address": "Banjar Abasan, Jl. Gunung Salak Utara No.88, Kerobokan, Kec. Kuta Utara, Kabupaten Badung, Bali 80117",
    "curriculum": "British + Indonesian",
    "language": "English",
    "grades": "Ages 3–18",
    "enrollment": "Not publicly disclosed",
    "feeLow": null,
    "feeHigh": null,
    "feeYear": "Does not publish fees",
    "founded": "n/a",
    "driveMin": 20,
    "roadKm": 6.0,
    "notes": "Small, family-style school; individual attention positioning.",
    "lat": -8.6603973,
    "lon": 115.1749669
  },
  {
    "name": "Enlight Christian School",
    "tier": "tier3",
    "tierLabel": "Tier 3 – niche",
    "area": "Padangsambian Klod, Denpasar Barat",
    "address": "Jl. Kubu Bias, Padangsambian Klod, Kec. Denpasar Barat, Kota Denpasar, Bali 80119",
    "curriculum": "American + Christian",
    "language": "English, Indonesian",
    "grades": "Ages 2–15",
    "enrollment": "Not publicly disclosed",
    "feeLow": 13950000,
    "feeHigh": 23500000,
    "feeYear": "2025/26",
    "founded": "n/a",
    "driveMin": 26,
    "roadKm": 8.7,
    "notes": "Lowest-cost school in the full landscape; faith-based curriculum.",
    "lat": -8.6832661,
    "lon": 115.1867824
  },
  {
    "name": "Amed Honeycomb School",
    "tier": "tier3",
    "tierLabel": "Tier 3 – different catchment",
    "area": "Amed, Abang (Karangasem — far East Bali)",
    "address": "Jalan Amed Celuk, Purwakerti, Kec. Abang, Kabupaten Karangasem, Bali 80852",
    "curriculum": "British (EYFS – iGCSE)",
    "language": "English",
    "grades": "Ages 2–16",
    "enrollment": "Not publicly disclosed",
    "feeLow": 54000000,
    "feeHigh": 95000000,
    "feeYear": "2026/27",
    "founded": "n/a",
    "driveMin": 166,
    "roadKm": 88.7,
    "notes": "Non-profit school serving the East Bali/Amed dive-tourism community — outside any realistic GSB catchment.",
    "lat": -8.3429845,
    "lon": 115.6416591
  },
  {
    "name": "Singaraja Montessori School",
    "tier": "tier3",
    "tierLabel": "Tier 3 – different catchment",
    "area": "Sukasada (Buleleng — North Bali)",
    "address": "Banjar Dinas Lebahsiung, Panji Anom, Kec. Sukasada, Kabupaten Buleleng, Bali 81116",
    "curriculum": "Montessori, bilingual (Indonesian primary / English secondary)",
    "language": "Indonesian, English",
    "grades": "Ages 3–12",
    "enrollment": "Not publicly disclosed",
    "feeLow": 16500000,
    "feeHigh": 18300000,
    "feeYear": "2024/25",
    "founded": "n/a",
    "driveMin": 144,
    "roadKm": 77.0,
    "notes": "Serves the North Bali (Singaraja) community — different catchment entirely.",
    "lat": -8.1467752,
    "lon": 115.0706318
  },
  {
    "name": "North Bali Bilingual School",
    "tier": "tier3",
    "tierLabel": "Tier 3 – different catchment",
    "area": "Sukasada (Buleleng — North Bali)",
    "address": "Bangah, Jl. Gn. Rinjani, Panji, Kec. Sukasada, Kabupaten Buleleng, Bali 81119",
    "curriculum": "Bilingual (curriculum detail not independently confirmed)",
    "language": "English, Indonesian",
    "grades": "Not independently confirmed",
    "enrollment": "Not publicly disclosed",
    "feeLow": null,
    "feeHigh": null,
    "feeYear": "Not publicly disclosed",
    "founded": "n/a",
    "driveMin": 146,
    "roadKm": 77.9,
    "notes": "Identified via Places search; limited public information available — recommend direct outreach if North Bali competitive intel is needed.",
    "lat": -8.1399595,
    "lon": 115.082253
  }
];

const CANGGU = { lat: -8.656, lon: 115.135 };

const TIER_META = {
  gsb:   { label: "Green School Bali", short: "Subject", color: "#E2BD70", soft: "#3B301B" },
  tier1: { label: "Tier 1 \u2014 Direct competitor", short: "Tier 1", color: "#68B797", soft: "#17372D" },
  tier2: { label: "Tier 2", short: "Tier 2", color: "#D69955", soft: "#3A2918" },
  tier3: { label: "Tier 3", short: "Tier 3", color: "#96A49D", soft: "#26322E" },
};

const WHY_WATCH = {
  "Bali Island School (BIS)": {
    why: "Only school in Bali authorised to run the full IB continuum (PYP\u2013MYP\u2013DP) from age 3 \u2014 directly overlaps GSB\u2019s international-curriculum, South Denpasar/Sanur expat families.",
    watch: "Enrollment hasn\u2019t been updated publicly in years \u2014 verify current scale directly.",
  },
  "Canggu Community School (CCS)": {
    why: "Sits inside Canggu/Berawa \u2014 the same physical catchment as many GSB families \u2014 with ~650 students, a 2025 DP average of 32 points, and UCL/Russell-Group-tier leaver outcomes.",
    watch: "Its top fee band (up to ~Rp295\u2013300m) now rivals GSB\u2019s ceiling \u2014 erodes GSB\u2019s fee-gap advantage.",
  },
  "Dyatmika School": {
    why: "Largest school in the entire landscape (775 students, 44 nationalities) at roughly a third of GSB\u2019s top fee \u2014 the biggest scale-and-value threat.",
    watch: "Bilingual EY/Primary model appeals to the same Indonesian and long-stay expat families GSB targets for its Local Scholarship cohort.",
  },
  "Gandhi Memorial Intercontinental School (GMIS Bali)": {
    why: "Full IB continuum (PYP/MYP/DP) plus Cambridge IGCSE dual-pathway at roughly half GSB\u2019s fee ceiling \u2014 an affordable full-IB alternative in Renon.",
    watch: "Explicit \u2018affordable IB\u2019 positioning could pull price-sensitive IB-seeking families before they reach GSB\u2019s price point.",
  },
  "Australian Independent School Bali (AIS)": {
    why: "IB World School (DP) with an Australian-curriculum core and CIS accreditation \u2014 competes for the same internationally-mobile, university-bound families.",
    watch: "Enrollment not disclosed \u2014 recommend direct competitive intelligence on current scale and DP cohort size.",
  },
  "ACS Bali": {
    why: "Newest, highest-capital entrant: purpose-built 4.8-hectare campus inside the large-scale Kura Kura Bali SEZ, backed by the ACS Singapore/Jakarta brand, Cambridge-to-IBDP pathway, fees already at/above CCS\u2019s top band.",
    watch: "Still a foundation cohort (opened 2025/26, Grades 1\u20138 in 2026/27) \u2014 but scale, backing, and available land make this the single highest-trajectory threat to monitor.",
  },
  "Taman Rama Intercultural School": {
    why: "One of Bali\u2019s oldest Cambridge/national-plus schools (Cambridge-registered since 2003) with a long-standing reputation among long-term expat and Indonesian families in Denpasar.",
    watch: "Fees are not publicly published \u2014 true price positioning versus GSB is unverified and should be sourced directly.",
  },
};

/* ============================== HELPERS ============================== */
const fmtIDRShort = (n) => (n == null ? "\u2014" : `Rp${(n / 1_000_000).toFixed(1)}M`);
const fmtIDRFull = (n) => (n == null ? "Not published" : `Rp ${n.toLocaleString()}`);
const fmtUSD = (n) => (n == null ? "\u2014" : `$${Math.round(n / USD_RATE).toLocaleString()}`);

function keyArea(school) {
  const area = school.area.toLowerCase();
  if (school.name.startsWith("ProEd Global School")) return "Canggu / Tabanan";
  if (/sukasada|buleleng|singaraja/.test(area)) return "North Bali";
  if (/amed|karangasem|abang/.test(area)) return "Amed / East Bali";
  if (/pecatu|uluwatu|jimbaran|kuta selatan/.test(area)) return "Kuta / Bukit";
  if (/ubud|mas,|sayan|peliatan|tegallalang|tampaksiring|pejeng/.test(area)) return "Ubud";
  if (/kedungu|buwit|tabanan|kediri/.test(area)) return "Tabanan";
  if (/sanur/.test(area)) return "Sanur";
  if (/tibubeneng|berawa|canggu|kerobokan|umalas|pererenan|dalung|munggu|mengwi/.test(area)) return "Canggu";
  if (/sibang kaja|abiansemal/.test(area)) return "Ubud / Central Bali";
  return "Denpasar";
}

function mainCurriculum(school) {
  const value = school.curriculum.toLowerCase();
  if (value.includes("full ib") || value.startsWith("ib ") || value.includes("ib pyp")) return "IB";
  if (value.includes("cambridge")) return "Cambridge";
  if (value.includes("australian")) return "Australian";
  if (value.includes("french")) return "French";
  if (value.includes("montessori")) return "Montessori";
  if (value.includes("american")) return "American";
  if (value.includes("british") || value.includes("english national curriculum")) return "British";
  if (value.includes("bilingual")) return "Bilingual";
  return "International / Alternative";
}

function enrollmentBand(school) {
  const value = school.enrollment.toLowerCase();
  const match = value.match(/^~?([\d,]+)/);
  if (!match) return "Not disclosed / new";
  const count = Number(match[1].replace(/,/g, ""));
  return count >= 500 ? "500+ students" : "Under 500 students";
}

function compactEnrollment(school) {
  const match = school.enrollment.match(/^~?[\d,]+(?:[–-][\d,]+)?\+?/);
  if (match) return match[0];
  return school.enrollment.toLowerCase().startsWith("new school") ? "New / not disclosed" : "Not disclosed";
}

/* ============================== STYLE ============================== */
function GlobalStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
      .atlas-root { font-family: 'IBM Plex Sans', sans-serif; background:#07110F; color:#E5EEE9; color-scheme:dark; }
      .atlas-display { font-family: 'Fraunces', serif; }
      .atlas-mono { font-family: 'IBM Plex Mono', monospace; }
      .atlas-root ::selection { background:#E2BD7055; }
      .atlas-scroll::-webkit-scrollbar { width:8px; height:8px; }
      .atlas-scroll::-webkit-scrollbar-thumb { background:#385046; border-radius:8px; }
      .atlas-scroll::-webkit-scrollbar-track { background:transparent; }
      .tab-btn { transition: all .15s ease; }
      .row-hover:hover { background:#162821 !important; cursor:pointer; }
      .pin { transition: r .15s ease, opacity .15s ease; cursor:pointer; }
      .pin:hover { opacity:1 !important; }
      .atlas-root input::placeholder { color:#70847A; }
      .atlas-root select option { background:#0D1A16; color:#E5EEE9; }
      @keyframes fadeIn { from{opacity:0; transform:translateY(4px);} to{opacity:1; transform:translateY(0);} }
      .fade-in { animation: fadeIn .25s ease; }
    `}</style>
  );
}

/* ============================== SMALL PARTS ============================== */
function TierDot({ tier, size = 9 }) {
  return (
    <span
      style={{
        display: "inline-block", width: size, height: size, borderRadius: 999,
        background: TIER_META[tier].color, flexShrink: 0,
      }}
    />
  );
}

function TierChip({ tier }) {
  const m = TIER_META[tier];
  return (
    <span
      className="atlas-mono"
      style={{
        display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11,
        padding: "3px 9px", borderRadius: 999, background: m.soft, color: m.color,
        fontWeight: 600, letterSpacing: 0.3, textTransform: "uppercase",
      }}
    >
      <TierDot tier={tier} size={7} /> {m.short}
    </span>
  );
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div
      style={{
        background: "#0D1A16", border: "1px solid #263A33", borderRadius: 14,
        padding: "18px 20px", flex: "1 1 190px", minWidth: 170,
      }}
    >
      <div className="atlas-mono" style={{ fontSize: 11, color: "#8B8578", letterSpacing: 0.6, textTransform: "uppercase", marginBottom: 8 }}>
        {label}
      </div>
      <div className="atlas-display" style={{ fontSize: 30, fontWeight: 600, color: accent || "#1E2A38", lineHeight: 1.1 }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: 12.5, color: "#66707F", marginTop: 6 }}>{sub}</div>}
    </div>
  );
}

/* ============================== DETAIL DRAWER ============================== */
function DetailDrawer({ school, onClose }) {
  if (!school) return null;
  const m = TIER_META[school.tier];
  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 50, display: "flex",
        justifyContent: "flex-end", background: "rgba(30,42,56,0.35)",
      }}
      onClick={onClose}
    >
      <div
        className="fade-in atlas-scroll"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(440px, 92vw)", background: "#0B1713", color: "#E5EEE9", height: "100%",
          overflowY: "auto", padding: "28px 26px", boxShadow: "-12px 0 30px rgba(0,0,0,0.15)",
        }}
      >
        <button
          onClick={onClose}
          style={{
            background: "#1A2B25", border: "1px solid #2C433A", borderRadius: 999, width: 32, height: 32,
            display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", marginBottom: 18,
          }}
        >
          <X size={16} color="#DDE8E2" />
        </button>

        <TierChip tier={school.tier} />
        <h2 className="atlas-display" style={{ fontSize: 25, fontWeight: 600, margin: "10px 0 4px", lineHeight: 1.15 }}>
          {school.name}
        </h2>
        <div style={{ fontSize: 13, color: "#66707F", marginBottom: 20, display: "flex", alignItems: "center", gap: 6 }}>
          <MapPin size={13} /> {school.area}
        </div>

        <DetailRow label="Curriculum" value={school.curriculum} />
        <DetailRow label="Language of instruction" value={school.language} />
        <DetailRow label="Grades / ages served" value={school.grades} />
        <DetailRow label="Current enrollment" value={school.enrollment} />
        <DetailRow
          label="Annual tuition"
          value={
            school.feeLow == null
              ? "Not publicly published"
              : `${fmtIDRFull(school.feeLow)} \u2013 ${fmtIDRFull(school.feeHigh)}  (approx. ${fmtUSD(school.feeLow)}\u2013${fmtUSD(school.feeHigh)})`
          }
          sub={school.feeYear}
        />
        <DetailRow label="Founded" value={school.founded || "n/a"} />
        <DetailRow label="Full address" value={school.address} />
        <DetailRow label="Notes" value={school.notes} last />
      </div>
    </div>
  );
}

function DetailRow({ label, value, sub, last }) {
  return (
    <div style={{ padding: "13px 0", borderBottom: last ? "none" : "1px solid #E3DFD1" }}>
      <div className="atlas-mono" style={{ fontSize: 10.5, color: "#8B8578", letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 4 }}>
        {label}
      </div>
      <div style={{ fontSize: 14, color: "#DDE8E2", lineHeight: 1.5 }}>{value}</div>
      {sub && <div style={{ fontSize: 11.5, color: "#8B8578", marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

/* ============================== MAP ============================== */
const TILE_SIZE = 256;
const BALI_VIEW = { lat: -8.44, lon: 115.18, zoom: 9 };

function geoToWorld(lat, lon, zoom) {
  const scale = TILE_SIZE * 2 ** zoom;
  const sin = Math.sin((Math.max(-85.0511, Math.min(85.0511, lat)) * Math.PI) / 180);
  return {
    x: ((lon + 180) / 360) * scale,
    y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * scale,
  };
}

function worldToGeo(x, y, zoom) {
  const scale = TILE_SIZE * 2 ** zoom;
  const n = Math.PI - (2 * Math.PI * y) / scale;
  return {
    lon: (x / scale) * 360 - 180,
    lat: (180 / Math.PI) * Math.atan(Math.sinh(n)),
  };
}

function MapView({ schools, onSelect }) {
  const mapRef = useRef(null);
  const dragRef = useRef(null);
  const [size, setSize] = useState({ width: 900, height: 560 });
  const [view, setView] = useState(BALI_VIEW);
  const [tierFilter, setTierFilter] = useState("all");
  const [hover, setHover] = useState(null);

  useEffect(() => {
    if (!mapRef.current) return undefined;
    const measure = () => setSize({ width: mapRef.current.clientWidth, height: mapRef.current.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(mapRef.current);
    return () => observer.disconnect();
  }, []);

  const centerWorld = geoToWorld(view.lat, view.lon, view.zoom);
  const topLeft = { x: centerWorld.x - size.width / 2, y: centerWorld.y - size.height / 2 };
  const tileRange = {
    x0: Math.floor(topLeft.x / TILE_SIZE),
    x1: Math.floor((topLeft.x + size.width) / TILE_SIZE),
    y0: Math.floor(topLeft.y / TILE_SIZE),
    y1: Math.floor((topLeft.y + size.height) / TILE_SIZE),
  };
  const tiles = [];
  const tileCount = 2 ** view.zoom;
  for (let y = tileRange.y0; y <= tileRange.y1; y += 1) {
    for (let x = tileRange.x0; x <= tileRange.x1; x += 1) {
      if (y >= 0 && y < tileCount) tiles.push({ x, y, wrappedX: ((x % tileCount) + tileCount) % tileCount });
    }
  }

  const screenPoint = (lat, lon) => {
    const point = geoToWorld(lat, lon, view.zoom);
    return { x: point.x - topLeft.x, y: point.y - topLeft.y };
  };

  const zoomBy = (delta) => setView((v) => ({ ...v, zoom: Math.max(8, Math.min(13, v.zoom + delta)) }));
  const resetView = () => setView(BALI_VIEW);

  const onPointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { x: event.clientX, y: event.clientY, center: geoToWorld(view.lat, view.lon, view.zoom) };
  };
  const onPointerMove = (event) => {
    if (!dragRef.current) return;
    const next = worldToGeo(
      dragRef.current.center.x - (event.clientX - dragRef.current.x),
      dragRef.current.center.y - (event.clientY - dragRef.current.y),
      view.zoom
    );
    setView((v) => ({ ...v, lat: next.lat, lon: next.lon }));
  };
  const stopDrag = () => { dragRef.current = null; };

  const activeSchools = schools.filter((s) => tierFilter === "all" || s.tier === tierFilter);
  const cangguPoint = screenPoint(CANGGU.lat, CANGGU.lon);
  const hoverPoint = hover ? screenPoint(hover.lat, hover.lon) : null;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
        <div>
          <div className="atlas-display" style={{ fontSize: 17, fontWeight: 600 }}>All Bali schools map</div>
          <div style={{ fontSize: 12.5, color: "#91A49A", marginTop: 3 }}>
            {activeSchools.length} of {schools.length} schools shown. Drag to move, zoom for dense areas, and click any marker for details.
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["all", "gsb", "tier1", "tier2", "tier3"].map((tier) => (
            <button
              key={tier}
              onClick={() => setTierFilter(tier)}
              className="tab-btn"
              style={{
                border: `1px solid ${tierFilter === tier ? "#68B797" : "#2A4038"}`,
                background: tierFilter === tier ? "#17372D" : "#0D1A16",
                color: tierFilter === tier ? "#DFF7ED" : "#9FB2A8",
                borderRadius: 999, padding: "6px 11px", cursor: "pointer", fontSize: 11.5, fontWeight: 600,
              }}
            >
              {tier === "all" ? `All (${schools.length})` : TIER_META[tier].short}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={mapRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onWheel={(event) => { event.preventDefault(); zoomBy(event.deltaY < 0 ? 1 : -1); }}
        style={{
          height: "clamp(480px, 66vh, 680px)", width: "100%", position: "relative", overflow: "hidden",
          borderRadius: 16, border: "1px solid #C9C3B0", background: "#B9D6DF", cursor: dragRef.current ? "grabbing" : "grab",
          touchAction: "none", boxShadow: "0 10px 30px rgba(30,42,56,0.09)",
        }}
      >
        {tiles.map((tile) => (
          <img
            key={`${view.zoom}-${tile.x}-${tile.y}`}
            src={`https://tile.openstreetmap.org/${view.zoom}/${tile.wrappedX}/${tile.y}.png`}
            alt=""
            draggable={false}
            style={{
              position: "absolute", width: TILE_SIZE, height: TILE_SIZE, maxWidth: "none", userSelect: "none",
              left: tile.x * TILE_SIZE - topLeft.x, top: tile.y * TILE_SIZE - topLeft.y,
            }}
          />
        ))}

        <div style={{ position: "absolute", left: cangguPoint.x, top: cangguPoint.y, transform: "translate(-50%, -50%)", pointerEvents: "none" }}>
          <div style={{ width: 12, height: 12, border: "2px solid #1E2A38", borderRadius: 999, background: "#FFFFFFAA" }} />
          <div className="atlas-mono" style={{ position: "absolute", left: 10, top: -2, fontSize: 10, fontWeight: 700, color: "#1E2A38", textShadow: "0 1px 2px #fff, 0 0 4px #fff" }}>CANGGU</div>
        </div>

        {activeSchools.map((school) => {
          const point = screenPoint(school.lat, school.lon);
          const isGSB = school.tier === "gsb";
          return (
            <button
              key={school.name}
              onPointerDown={(event) => event.stopPropagation()}
              onMouseEnter={() => setHover(school)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(school)}
              onBlur={() => setHover(null)}
              onClick={() => onSelect(school)}
              aria-label={`Open details for ${school.name}`}
              style={{
                position: "absolute", left: point.x, top: point.y, transform: "translate(-50%, -100%)",
                width: isGSB ? 24 : 18, height: isGSB ? 24 : 18, padding: 0, borderRadius: "50% 50% 50% 0",
                rotate: "-45deg", border: "2px solid #FFFFFF", background: TIER_META[school.tier].color,
                boxShadow: "0 2px 7px rgba(30,42,56,.45)", cursor: "pointer", zIndex: hover === school ? 8 : isGSB ? 6 : 4,
              }}
            >
              <span style={{ display: "block", width: 5, height: 5, margin: "auto", borderRadius: 999, background: "#FFFFFF", rotate: "45deg" }} />
            </button>
          );
        })}

        {hover && hoverPoint && (
          <div style={{
            position: "absolute", zIndex: 20, left: Math.min(size.width - 230, Math.max(8, hoverPoint.x + 12)),
            top: Math.min(size.height - 78, Math.max(8, hoverPoint.y - 70)), width: 210,
            background: "#1E2A38", color: "#FBFAF6", padding: "9px 11px", borderRadius: 9,
            boxShadow: "0 5px 18px rgba(0,0,0,.22)", pointerEvents: "none",
          }}>
            <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.25 }}>{hover.name}</div>
            <div className="atlas-mono" style={{ fontSize: 10.5, color: "#D8D4C8", marginTop: 4 }}>
              {hover.area} · {fmtIDRShort(hover.feeLow)}–{fmtIDRShort(hover.feeHigh)}
            </div>
          </div>
        )}

        <div style={{ position: "absolute", right: 12, top: 12, zIndex: 30, display: "grid", gap: 6 }}>
          {[
            { label: "Zoom in", icon: <Plus size={17} />, action: () => zoomBy(1) },
            { label: "Zoom out", icon: <Minus size={17} />, action: () => zoomBy(-1) },
            { label: "Show all Bali", icon: <LocateFixed size={16} />, action: resetView },
          ].map((control) => (
            <button key={control.label} aria-label={control.label} title={control.label} onPointerDown={(e) => e.stopPropagation()} onClick={control.action}
              style={{ width: 34, height: 34, border: "1px solid #385046", borderRadius: 8, background: "#0D1A16", display: "grid", placeItems: "center", cursor: "pointer", color: "#E5EEE9", boxShadow: "0 2px 8px #0006" }}>
              {control.icon}
            </button>
          ))}
        </div>

        <div style={{ position: "absolute", left: 10, bottom: 8, zIndex: 20, background: "#FFFFFFD9", padding: "3px 7px", borderRadius: 5, fontSize: 9.5, color: "#4B5768" }}>
          © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" style={{ color: "inherit" }}>OpenStreetMap contributors</a>
        </div>
      </div>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 12 }}>
        {Object.entries(TIER_META).map(([key, meta]) => (
          <div key={key} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11.5, color: "#9FB2A8" }}><TierDot tier={key} /> {meta.label}</div>
        ))}
      </div>
    </div>
  );
}

/* ============================== TABLE ============================== */
function LandscapeTable({ schools, onSelect }) {
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState("all");
  const [areaFilter, setAreaFilter] = useState("all");
  const [curriculumFilter, setCurriculumFilter] = useState("all");
  const [enrollmentFilter, setEnrollmentFilter] = useState("all");
  const [sortKey, setSortKey] = useState("name");
  const [sortDir, setSortDir] = useState("asc");

  const enriched = useMemo(() => schools.map((school) => ({
    ...school,
    keyArea: keyArea(school),
    mainCurriculum: mainCurriculum(school),
    enrollmentBand: enrollmentBand(school),
    enrollmentCompact: compactEnrollment(school),
  })), [schools]);
  const areaOptions = useMemo(() => [...new Set(enriched.map((s) => s.keyArea))].sort(), [enriched]);
  const curriculumOptions = useMemo(() => [...new Set(enriched.map((s) => s.mainCurriculum))].sort(), [enriched]);

  const filtered = useMemo(() => {
    let rows = enriched.filter((s) => tier === "all" || s.tier === tier);
    if (areaFilter !== "all") rows = rows.filter((s) => s.keyArea === areaFilter);
    if (curriculumFilter !== "all") rows = rows.filter((s) => s.mainCurriculum === curriculumFilter);
    if (enrollmentFilter !== "all") rows = rows.filter((s) => s.enrollmentBand === enrollmentFilter);
    if (query.trim()) {
      const q = query.toLowerCase();
      rows = rows.filter(
        (s) => s.name.toLowerCase().includes(q) || s.curriculum.toLowerCase().includes(q) ||
          s.area.toLowerCase().includes(q) || s.keyArea.toLowerCase().includes(q) ||
          s.mainCurriculum.toLowerCase().includes(q) || s.enrollment.toLowerCase().includes(q)
      );
    }
    rows = [...rows].sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey];
      if (av == null) av = sortDir === "asc" ? Infinity : -Infinity;
      if (bv == null) bv = sortDir === "asc" ? Infinity : -Infinity;
      if (typeof av === "string") return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      return sortDir === "asc" ? av - bv : bv - av;
    });
    return rows;
  }, [enriched, query, tier, areaFilter, curriculumFilter, enrollmentFilter, sortKey, sortDir]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  const Th = ({ label, k, width }) => (
    <th
      onClick={() => k && toggleSort(k)}
      style={{
        textAlign: "left", padding: "10px 12px", fontSize: 10.5, letterSpacing: 0.5, textTransform: "uppercase",
        color: "#91A49A", cursor: k ? "pointer" : "default", whiteSpace: "nowrap", width,
        borderBottom: "1.5px solid #2A4038", userSelect: "none",
      }}
      className="atlas-mono"
    >
      <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
        {label} {k && <ArrowUpDown size={10} opacity={sortKey === k ? 1 : 0.35} />}
      </span>
    </th>
  );

  const FilterSelect = ({ value, onChange, label, options }) => (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label={label}
      style={{ minWidth: 150, padding: "9px 30px 9px 11px", borderRadius: 9, border: "1px solid #2A4038", background: "#0D1A16", color: "#DDE8E2", fontSize: 12, outline: "none" }}
    >
      <option value="all">All {label.toLowerCase()}</option>
      {options.map((option) => <option key={option} value={option}>{option}</option>)}
    </select>
  );

  return (
    <div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16, alignItems: "center" }}>
        <div style={{ position: "relative", flex: "1 1 240px", maxWidth: 320 }}>
          <Search size={15} style={{ position: "absolute", left: 11, top: 10, color: "#8B8578" }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search school, curriculum, area…"
            style={{
              width: "100%", padding: "9px 12px 9px 34px", borderRadius: 10, border: "1px solid #2A4038",
              background: "#0D1A16", color: "#E5EEE9", fontSize: 13, outline: "none", boxSizing: "border-box",
            }}
          />
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["all", "gsb", "tier1", "tier2", "tier3"].map((t) => (
            <button
              key={t}
              onClick={() => setTier(t)}
              className="tab-btn"
              style={{
                padding: "7px 13px", borderRadius: 999, fontSize: 12, fontWeight: 600, cursor: "pointer",
                border: "1px solid " + (tier === t ? "#68B797" : "#2A4038"),
                background: tier === t ? "#17372D" : "#0D1A16",
                color: tier === t ? "#DFF7ED" : "#9FB2A8",
              }}
            >
              {t === "all" ? `All (${schools.length})` : TIER_META[t].short}
            </button>
          ))}
        </div>
        <FilterSelect value={areaFilter} onChange={setAreaFilter} label="Key areas" options={areaOptions} />
        <FilterSelect value={curriculumFilter} onChange={setCurriculumFilter} label="Curricula" options={curriculumOptions} />
        <FilterSelect
          value={enrollmentFilter}
          onChange={setEnrollmentFilter}
          label="Enrollment"
          options={["500+ students", "Under 500 students", "Not disclosed / new"]}
        />
        <div className="atlas-mono" style={{ fontSize: 11.5, color: "#82958B", marginLeft: "auto" }}>
          {filtered.length} of {schools.length} schools
        </div>
      </div>

      <div className="atlas-scroll" style={{ overflowX: "auto", border: "1px solid #263A33", borderRadius: 14, background: "#0D1815" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 1250 }}>
          <thead>
            <tr>
              <Th label="School" k="name" width="21%" />
              <Th label="Key area" k="keyArea" />
              <Th label="Main curriculum" k="mainCurriculum" />
              <Th label="Tier" />
              <Th label="Grades" width="15%" />
              <Th label="Enrollment" k="enrollmentCompact" />
              <Th label="Fee low" k="feeLow" />
              <Th label="Fee high" k="feeHigh" />
              <Th label="" width="30" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr
                key={s.name}
                className="row-hover"
                onClick={() => onSelect(s)}
                style={{ borderBottom: "1px solid #20312B", background: i % 2 ? "#0A1512" : "#0D1916" }}
              >
                <td style={{ padding: "11px 12px", fontSize: 13.5, fontWeight: 600, color: "#E7F0EB" }}>{s.name}</td>
                <td style={{ padding: "11px 12px", fontSize: 12.5, color: "#B8C9C0" }}>{s.keyArea}</td>
                <td style={{ padding: "11px 12px", fontSize: 12.5, color: "#B8C9C0" }}>{s.mainCurriculum}</td>
                <td style={{ padding: "11px 12px" }}><TierChip tier={s.tier} /></td>
                <td style={{ padding: "11px 12px", fontSize: 12.5, color: "#AFC0B8" }}>{s.grades}</td>
                <td className="atlas-mono" style={{ padding: "11px 12px", fontSize: 12, color: "#D1DDD7" }}>{s.enrollmentCompact}</td>
                <td className="atlas-mono" style={{ padding: "11px 12px", fontSize: 12.5 }}>{fmtIDRShort(s.feeLow)}</td>
                <td className="atlas-mono" style={{ padding: "11px 12px", fontSize: 12.5 }}>{fmtIDRShort(s.feeHigh)}</td>
                <td style={{ padding: "11px 12px" }}><ChevronRight size={15} color="#B8B2A0" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================== FEE BENCHMARK ============================== */
function FeeBenchmark({ schools, onSelect }) {
  const data = useMemo(() => {
    return schools
      .filter((s) => s.feeLow != null && s.feeHigh != null)
      .map((s) => ({
        name: s.name.replace(" (BIS)", "").replace(" (CCS)", "").replace(" (GMIS Bali)", "").replace(" (AIS)", ""),
        full: s,
        base: +(s.feeLow / 1_000_000).toFixed(1),
        range: +((s.feeHigh - s.feeLow) / 1_000_000).toFixed(1),
        high: +(s.feeHigh / 1_000_000).toFixed(1),
        isGSB: s.tier === "gsb",
      }))
      .sort((a, b) => a.high - b.high);
  }, [schools]);
  const unpublished = useMemo(() => schools.filter((s) => s.feeLow == null || s.feeHigh == null), [schools]);

  return (
    <div>
      <div className="atlas-display" style={{ fontSize: 17, fontWeight: 600, marginBottom: 3 }}>
        Annual tuition range — all schools with published fees
      </div>
      <p style={{ fontSize: 12.5, color: "#91A49A", marginBottom: 18 }}>
        {data.length} schools publish a usable annual range; the remaining {unpublished.length} are listed below rather than silently excluded. IDR millions per year. Click a bar to open the school.
      </p>
      <div style={{ background: "#0D1A16", border: "1px solid #263A33", borderRadius: 16, padding: "18px 10px 6px" }}>
        <ResponsiveContainer width="100%" height={Math.max(420, data.length * 39)}>
          <BarChart data={data} layout="vertical" margin={{ top: 4, right: 34, bottom: 4, left: 4 }} barCategoryGap={16}>
            <CartesianGrid strokeDasharray="2 5" stroke="#EAE6D8" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#8B8578" }} axisLine={{ stroke: "#D8D4C8" }} tickLine={false} unit="M" />
            <YAxis type="category" dataKey="name" width={190} tick={{ fontSize: 12, fontFamily: "IBM Plex Sans", fill: "#C8D6CF" }} axisLine={false} tickLine={false} />
            <RTooltip
              cursor={{ fill: "#172721" }}
              content={({ active, payload }) => {
                if (!active || !payload || !payload.length) return null;
                const d = payload[0].payload;
                return (
                  <div style={{ background: "#1E2A38", color: "#FBFAF6", padding: "8px 12px", borderRadius: 8, fontSize: 12 }}>
                    <div style={{ fontWeight: 600, marginBottom: 3 }}>{d.name}</div>
                    <div className="atlas-mono">Rp{d.base}M \u2013 Rp{d.high}M / yr</div>
                  </div>
                );
              }}
            />
            <Bar dataKey="base" stackId="a" fill="transparent" isAnimationActive={false} />
            <Bar dataKey="range" stackId="a" radius={[0, 6, 6, 0]} isAnimationActive={false}>
              {data.map((d, i) => (
                <Cell
                  key={i}
                  fill={TIER_META[d.full.tier].color}
                  cursor="pointer"
                  onClick={() => onSelect(d.full)}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", marginTop: 12, fontSize: 12 }}>
        {Object.entries(TIER_META).map(([key, meta]) => (
          <span key={key} style={{ display: "flex", alignItems: "center", gap: 6 }}><TierDot tier={key} /> {meta.label}</span>
        ))}
      </div>
      {unpublished.length > 0 && (
        <div style={{ marginTop: 22, background: "#0D1A16", border: "1px solid #263A33", borderRadius: 14, padding: 16 }}>
          <div className="atlas-display" style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Fees not publicly published ({unpublished.length})</div>
          <div style={{ fontSize: 12, color: "#91A49A", marginBottom: 12 }}>These schools remain in the benchmark inventory; no fee has been invented for them.</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 7 }}>
            {unpublished.map((school) => (
              <button key={school.name} onClick={() => onSelect(school)} className="row-hover"
                style={{ display: "flex", alignItems: "center", gap: 8, textAlign: "left", border: "1px solid #263A33", borderRadius: 8, background: "#0A1512", padding: "8px 10px", color: "#DDE8E2", fontSize: 12, cursor: "pointer" }}>
                <TierDot tier={school.tier} size={7} /> {school.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================== TIER 1 CARDS ============================== */
function Tier1Cards({ schools, onSelect }) {
  const tier1 = schools.filter((s) => s.tier === "tier1");
  return (
    <div>
      <div className="atlas-display" style={{ fontSize: 17, fontWeight: 600, marginBottom: 3 }}>
        Tier 1 — direct competitors
      </div>
      <p style={{ fontSize: 12.5, color: "#91A49A", marginBottom: 18 }}>
        The {tier1.length} schools most directly competing for Green School Bali’s target families — full or
        near-full pathway, credible international curriculum, and the scale or brand to be a live consideration.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
        {tier1.map((s) => {
          const ww = WHY_WATCH[s.name] || {};
          const isHighest = s.name === "ACS Bali";
          const enrollMatch = s.enrollment.match(/^~?\d[\d,]*\+?/);
          const enrollShort = enrollMatch ? enrollMatch[0] : "n/d";
          return (
            <div
              key={s.name}
              onClick={() => onSelect(s)}
              className="row-hover"
              style={{
                background: "#0D1A16", border: "1px solid " + (isHighest ? "#D26B5A88" : "#263A33"),
                borderRadius: 14, padding: 18, cursor: "pointer", position: "relative",
              }}
            >
              {isHighest && (
                <div
                  className="atlas-mono"
                  style={{
                    position: "absolute", top: -10, left: 14, background: "#A34C3D", color: "#FBEEEA",
                    fontSize: 9.5, fontWeight: 700, padding: "3px 9px", borderRadius: 999, letterSpacing: 0.4,
                    display: "flex", alignItems: "center", gap: 4,
                  }}
                >
                  <AlertTriangle size={10} /> HIGHEST-TRAJECTORY THREAT
                </div>
              )}
              <div className="atlas-display" style={{ fontSize: 15.5, fontWeight: 600, marginTop: isHighest ? 6 : 0 }}>{s.name}</div>
              <div style={{ fontSize: 11.5, color: "#8B8578", margin: "3px 0 12px", display: "flex", alignItems: "center", gap: 5 }}>
                <MapPin size={11} /> {s.area}
              </div>

              <div style={{ display: "flex", gap: 14, marginBottom: 12, flexWrap: "wrap" }}>
                <MiniStat icon={<Users size={12} />} value={enrollShort} label="enrolled" />
                <MiniStat icon={<Banknote size={12} />} value={fmtIDRShort(s.feeLow)} label="from/yr" />
              </div>

              <div style={{ fontSize: 12, lineHeight: 1.55, color: "#B8C9C0", marginBottom: 10 }}>
                <span style={{ fontWeight: 700, color: "#68B797" }}>Why it competes — </span>{ww.why}
              </div>
              <div style={{ fontSize: 12, lineHeight: 1.55, color: "#B8C9C0" }}>
                <span style={{ fontWeight: 700, color: "#D26B5A" }}>Watch-out — </span>{ww.watch}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MiniStat({ icon, value, label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11.5, color: "#A8BAB1" }}>
      <span style={{ color: "#B8934A" }}>{icon}</span>
      <span className="atlas-mono" style={{ fontWeight: 600 }}>{value}</span>
      <span style={{ color: "#8B8578" }}>{label}</span>
    </div>
  );
}

/* ============================== APP ============================== */
export default function BaliSchoolsApp() {
  const [tab, setTab] = useState("map");
  const [selected, setSelected] = useState(null);

  const TABS = [
    { id: "map", label: "Map" },
    { id: "table", label: "Full landscape" },
    { id: "fees", label: "Fee benchmark" },
    { id: "tier1", label: "Tier 1 deep-dive" },
  ];

  return (
    <div className="atlas-root" style={{ minHeight: "100%", padding: "0 0 60px" }}>
      <GlobalStyle />

      {/* HEADER */}
      <div style={{ background: "linear-gradient(135deg, #07110F 0%, #10231C 65%, #1A2A20 100%)", color: "#F2F7F4", padding: "34px 28px 30px", borderBottom: "1px solid #294238" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <h1 className="atlas-display" style={{ fontSize: 32, fontWeight: 600, margin: 0, lineHeight: 1.1 }}>
            Bali Competitive Atlas
          </h1>
          <p style={{ fontSize: 14, color: "#B7BFC9", marginTop: 8, maxWidth: 640 }}>
            {SCHOOLS.length} international schools mapped across Bali — location, curriculum, fees and enrollment in one interactive view.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 28px" }}>
        {/* TABS */}
        <div style={{ display: "flex", gap: 6, marginTop: 24, marginBottom: 22, borderBottom: "1px solid #E3DFD1", flexWrap: "wrap" }}>
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="tab-btn"
              style={{
                padding: "10px 16px", border: "none", background: "none", cursor: "pointer",
                fontSize: 13.5, fontWeight: 600, color: tab === t.id ? "#E6F0EB" : "#82958B",
                borderBottom: tab === t.id ? "2.5px solid #B8934A" : "2.5px solid transparent",
                marginBottom: -1,
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="fade-in" key={tab}>
          {tab === "map" && <MapView schools={SCHOOLS} onSelect={setSelected} />}
          {tab === "table" && <LandscapeTable schools={SCHOOLS} onSelect={setSelected} />}
          {tab === "fees" && <FeeBenchmark schools={SCHOOLS} onSelect={setSelected} />}
          {tab === "tier1" && <Tier1Cards schools={SCHOOLS} onSelect={setSelected} />}
        </div>

        {/* FOOTER */}
        <div style={{ marginTop: 46, paddingTop: 18, borderTop: "1px solid #263A33", fontSize: 11, color: "#82958B", lineHeight: 1.6 }}>
          Compiled from public sources (school websites, international-schools-database.com, Google Places) as of
          August 2026. Fees and enrollment reset each academic year and several schools do not publish either —
          reverify before board-level use.
        </div>
      </div>

      <DetailDrawer school={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
