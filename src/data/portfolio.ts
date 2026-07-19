// src/data/portfolio.ts
// Semua data CV Dwi Maharani Purwati — single source of truth

export const profile = {
  name: "Dwi Maharani Purwati",
  nameShort: "DMP",
  tagline: "Backend Developer · Cloud Engineer · AI Enthusiast",
  taglineLines: ["Backend Developer", "Cloud Engineer", "AI Enthusiast"],
  bio: "Lulusan Teknologi Informasi Politeknik Negeri Madiun dengan keahlian di bidang pengembangan backend, komputasi awan, dan kecerdasan buatan (AI). Distinction Graduate — Bangkit Academy by Google.",
  location: "Kabupaten Madiun, Jawa Timur",
  email: "maharanidwi883@gmail.com",
  phone: "085704404348",
  linkedin: "https://www.linkedin.com/in/dwmhrani/",
  github: "https://github.com/dwmhranii",
  available: true,
} as const;

export const stats = [
  { value: "3.58", label: "GPA / 4.00", suffix: "" },
  { value: "5+", label: "Projects Built", suffix: "" },
  { value: "2", label: "Cloud Certs", suffix: "" },
  { value: "95%", label: "Task Accuracy", suffix: "" },
] as const;

export const floatingTags = [
  "backend_dev",
  "cloud_computing",
  "machine_learning",
  "iot_systems",
  "golang",
  "gcp",
  "svm_algorithm",
  "devops",
] as const;

export type Skill = {
  name: string;
  sub: string;
  icon: string;
  category: "backend" | "cloud" | "ai" | "frontend" | "database" | "other";
};

export const skills: Skill[] = [
  { name: "Golang", sub: "GoFiber · GORM", icon: "🐹", category: "backend" },
  { name: "Node.js", sub: "Express.js", icon: "🟢", category: "backend" },
  { name: "PHP", sub: "Yii2 · Laravel", icon: "🐘", category: "backend" },
  { name: "Laravel", sub: "PHP Framework", icon: "🟧", category: "backend" },
  { name: "Yii2", sub: "PHP Framework", icon: "⚡", category: "backend" },
  { name: "Google Cloud", sub: "GCP · DevOps", icon: "☁️", category: "cloud" },
  { name: "Alibaba Cloud", sub: "ACA Certified", icon: "🔶", category: "cloud" },
  { name: "Machine Learning", sub: "SVM · AI Systems", icon: "🧠", category: "ai" },
  { name: "Data Science", sub: "Analytics · Python", icon: "📊", category: "ai" },
  { name: "IoT Systems", sub: "Real-time · Sensors", icon: "📡", category: "ai" },
  { name: "React.js", sub: "Tailwind CSS", icon: "⚛️", category: "frontend" },
  { name: "PostgreSQL", sub: "Firebase", icon: "🗄️", category: "database" },
  { name: "MySQL", sub: "Relational DB", icon: "🐬", category: "database" },
  { name: "JavaScript", sub: "HTML · CSS", icon: "✨", category: "frontend" },
  { name: "Python", sub: "ML · Data Science", icon: "🐍", category: "ai" },
];

export type Experience = {
  period: string;
  role: string;
  company: string;
  location: string;
  type: "full-time" | "internship" | "freelance" | "training" | "virtual";
  tags: string[];
  highlights: string[];
};

export const experiences: Experience[] = [
  {
    period: "Jul 2026 — Present",
    role: "Junior Programmer",
    company: "PT Datanode Naralogi Siberkarya",
    location: "Kabupaten Madiun",
    type: "full-time",
    tags: ["Web Development", "PRD", "Website Analysis", "System Migration"],
    highlights: [
      "Mengelola dan memelihara berbagai website produksi agar berjalan dengan optimal.",
      "Menyusun Product Requirement Document (PRD) untuk spesifikasi dan alur proyek.",
      "Melakukan analisis website mendalam untuk peningkatan performa dan keandalan.",
      "Melakukan migrasi sistem website lama ke stack teknologi terbaru yang lebih modern."
    ],
  },
  {
    period: "Nov 2025 — May 2026",
    role: "IT Staff",
    company: "PT. Fibermedia Linktel Akses Indonesia",
    location: "Kabupaten Malang",
    type: "full-time",
    tags: ["Web Development", "IT Support", "Security"],
    highlights: [
      "Meningkatkan efisiensi akses informasi website ±40%",
      "Keakuratan konten layanan mencapai 95%",
      "Meningkatkan keamanan data publik 30%",
    ],
  },
  {
    period: "Oct 2025 — Jan 2026",
    role: "Social Media Specialist / Content Planner",
    company: "PT. Artomoro Legal Propertindo × Reallexa",
    location: "Jakarta (Virtual)",
    type: "virtual",
    tags: ["Content Strategy", "Analytics", "Social Media"],
    highlights: [
      "Reach konten meningkat ±30%",
      "Engagement rate naik ±20% per periode evaluasi",
      "Akurasi konten 95% melalui koordinasi tim",
    ],
  },
  {
    period: "Jun 2024 — Nov 2024",
    role: "Junior Programmer",
    company: "CV Javatekno Mitra Solusi",
    location: "Ponorogo",
    type: "internship",
    tags: ["YII2", "React.js", "Tailwind CSS", "PHP"],
    highlights: [
      "Menyelesaikan 3+ modul fitur YII2",
      "Deployment frontend React.js + Tailwind ±30% lebih efisien",
      "Akurasi data Survey PLN ±95%",
    ],
  },
  {
    period: "Sep 2024 — Jan 2025",
    role: "Cloud Computing Cohort — Distinction Graduate",
    company: "Bangkit Academy by Google, GoTo, Traveloka",
    location: "Remote",
    type: "training",
    tags: ["GCP", "DevOps", "Cloud Architecture", "Capstone"],
    highlights: [
      "Lulus dengan predikat Distinction Graduate",
      "Capstone project lintas disiplin: Cloud, Machine Learning, Mobile",
      "Menguasai GCP, DevOps, Application Deployment",
    ],
  },
];

export type ProjectDomain = "mobile" | "iot" | "web" | "ml" | "ai";

// "public"  → tampilkan tombol GitHub dengan link
// "private" → tampilkan badge "Private Repository 🔒"
// "none"    → tidak tampilkan apapun (cukup dijelaskan hasilnya)
export type SourceAccess = "public" | "private" | "none";

export type VideoSource = {
  youtubeId?: string;  // dari URL: youtube.com/watch?v=XXXX
  driveId?:   string;  // dari URL: drive.google.com/file/d/XXXX/view
  src?:       string;  // file lokal: /public/videos/nama.mp4
  title?:     string;
  poster?:    string;  // thumbnail image
};

export type PhotoItem = { src: string; alt: string; caption?: string };

// media bisa satu item atau array campuran foto + video
export type ProjectMediaItem =
  | { kind: "image";   src: string; alt: string; caption?: string }
  | { kind: "web";     url: string; label?: string }
  | { kind: "gallery"; images: PhotoItem[] }
  | ({ kind: "video" } & VideoSource);

// ProjectMedia: satu item, atau array untuk kombinasi (mis. video + gallery)
export type ProjectMedia = ProjectMediaItem | ProjectMediaItem[];

export type Project = {
  number: string;
  name: string;
  description: string;
  detail: string;           // deskripsi panjang + peranmu — ditampilkan di modal
  stack: string[];
  type: "capstone" | "thesis" | "personal" | "internship";
  domains: ProjectDomain[];
  featured: boolean;
  year: string;
  highlight?: string;       // satu baris impact metric
  // Source code access control
  sourceAccess: SourceAccess;
  githubUrl?: string | { url: string; label: string }[];
  // Live demo
  liveUrl?: string;
  // Media di dalam modal
  media?: ProjectMedia;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Fibermedia Play CMS",
    description: "Custom CMS untuk website company profile ISP, mencakup paket layanan, coverage area, addon, dan konten dinamis.",
    detail:
      "Fibermedia Play CMS merupakan sistem manajemen konten berbasis web yang saya kerjakan untuk mendukung kebutuhan operasional website perusahaan internet service provider. " +
      "Melalui CMS ini, admin dapat mengelola data paket internet, area coverage, banner promosi, FAQ, halaman statis, dan addon layanan tambahan secara terpusat. " +
      "Project ini dirancang agar website publik dapat menampilkan data secara dinamis, sehingga pembaruan konten menjadi lebih efisien, scalable, dan mudah digunakan oleh admin non-teknis. " +
      "Kontribusi saya mencakup pengembangan fitur CRUD, penyusunan struktur database, integrasi backend–frontend, validasi input, serta implementasi tampilan admin untuk mempermudah proses pengelolaan konten.",
    stack: ["Laravel", "PHP", "MySQL", "Blade", "JavaScript", "Bootstrap"],
    type: "internship",
    domains: ["web"],
    featured: true,
    year: "2026",
    highlight: "Custom CMS for ISP Website",
    sourceAccess: "private",
    media: {
      kind: "web",
      url: "https://fibermediaplay.net/",
      label: "fibermediaplay.net",
    },
  },
  {
    number: "02",
    name: "Cofflyze",
    description: "Sistem analisis penyakit daun kopi berbasis AI — Capstone Bangkit Academy.",
    detail:
      "Cofflyze adalah sistem cerdas untuk mendeteksi penyakit daun kopi menggunakan model computer vision berbasis TensorFlow. " +
      "Mengambil gambar daun di lapangan menggunakan kamera, mengirimnya ke backend GCP untuk inferensi model. " +
      "Hasilnya ditampilkan real-time di aplikasi Flutter beserta rekomendasi penanganan penyakit. " +
      "Peranku: Cloud Engineer — merancang arsitektur GCP, deployment model, integrasi API antara mobile dan backend, dan dokumentasi.",
    stack: ["Python", "TensorFlow", "GCP", "Flutter", "Firebase"],
    type: "capstone",
    domains: ["ai", "ml", "mobile"],
    featured: true,
    year: "2024",
    highlight: "Bangkit Academy Capstone",
    sourceAccess: "public",
    githubUrl: "https://github.com/Cofflyze-Capstone-Project",
    // Foto: taruh file di /public/projects/ lalu uncomment media di bawah
    // media: { kind: "gallery", images: [
    //   { src: "/projects/cofflyze-hardware.jpg", alt: "Hardware IoT", caption: "Sensor unit di lapangan" },
    //   { src: "/projects/cofflyze-app.jpg",      alt: "Flutter app",  caption: "Hasil deteksi real-time" },
    // ]},
    media: [
      {
        kind: "gallery",
        images: [
          { src: "/images/Cofflyze.png", alt: "apk", caption: "splash screen" },
        ],
      },
      {
        kind: "video",
        driveId: "1iZdncz9Pb69uIG-XlTdT6s82Yy5aEZtN",
        title: "Demo sistem",
      },
    ],
  },
  {
    number: "03",
    name: "Water Quality Monitor",
    description: "Tugas Akhir: SVM untuk klasifikasi kualitas air real-time — IoT + mobile.",
    detail:
      "Sistem pemantauan kualitas air berbasis IoT menggunakan sensor pH, turbidity, dan TDS. " +
      "Data dikirim via MQTT ke backend cloud, diklasifikasikan model SVM menjadi layak/tidak layak. " +
      "Dashboard Flutter menampilkan grafik real-time dan riwayat kualitas air. " +
      "Peranku: full-stack — hardware wiring, ML model training, backend API, dan mobile UI.",
    stack: ["SVM", "Python", "IoT", "Flutter", "Cloud", "MySQL", "MQTT"],
    type: "thesis",
    domains: ["ml", "iot", "mobile"],
    featured: true,
    year: "2025",
    highlight: "Final Project — Politeknik Negeri Madiun",
    sourceAccess: "public",
    githubUrl: "https://github.com/dwmhranii/waterlensApk", // ← ganti repo aslimu
    // ─── OPSI MEDIA (pilih salah satu atau gabungkan) ───
    //
    // Opsi A — Hanya foto:
    // media: { kind: "gallery", images: [
    //   { src: "/projects/wqm-sensor.jpg",    alt: "Rangkaian sensor IoT",   caption: "Sensor pH, turbidity, dan TDS" },
    //   { src: "/projects/wqm-dashboard.jpg", alt: "Dashboard Flutter",      caption: "Monitoring real-time" },
    // ]},
    //
    // Opsi B — Hanya video (YouTube):
    // media: { kind: "video", youtubeId: "XXXX", title: "Demo Water Quality Monitor" },
    //
    // Opsi C — Foto + Video sekaligus (ARRAY):
    media: [
      { kind: "gallery", images: [
        { src: "/images/Picture2.jpg",    alt: "Hardware sensor",    caption: "Sensor pH, turbidity, TDS" },
        { src: "/images/Picture1.jpg", alt: "Dashboard Flutter",  caption: "Monitoring real-time" },
      ]},
      { kind: "video",
        driveId: "1iZdncz9Pb69uIG-XlTdT6s82Yy5aEZtN",
        title: "Demo sistem", },
    ],
  },
  {
    number: "04",
    name: "POS Application",
    description: "Point of Sale cloud-native — GoFiber REST API, GORM, JWT Auth.",
    detail:
      "Backend API sistem kasir modern dengan arsitektur RESTful. " +
      "GoFiber untuk performa tinggi, GORM sebagai ORM ke PostgreSQL, JWT untuk autentikasi stateless. " +
      "Fitur lengkap: manajemen produk & kategori, transaksi & struk digital, laporan harian/bulanan, multi-kasir. " +
      "Peranku: backend engineer — desain DB schema, implementasi semua endpoint, containerisasi Docker.",
    stack: ["Golang", "GoFiber", "GORM", "JWT", "PostgreSQL", "Docker"],
    type: "personal",
    domains: ["web"],
    featured: true,
    year: "2024",
    highlight: "Cloud-native · JWT Auth · Docker",
    sourceAccess: "private",
    liveUrl: "https://your-pos-demo.vercel.app",
    media: { kind: "web", url: "https://your-pos-demo.vercel.app", label: "your-pos-demo.vercel.app" },
  },
  {
    number: "05",
    name: "Apotek Recommendation System",
    description: "Rekomendasi apotek berbasis PHP & filtering algorithm. Akurasi +10–15%.",
    detail:
      "Aplikasi web untuk mencari apotek terdekat berdasarkan ketersediaan obat. " +
      "Menggunakan algoritma content-based filtering dengan data lokasi dan stok. " +
      "Dibangun dengan YII2 Framework — akurasi rekomendasi meningkat 10–15% vs pencarian manual. " +
      "Peranku: backend developer — implementasi algoritma, query optimasi MySQL, dan integrasi frontend.",
    stack: ["PHP", "HTML", "CSS", "MySQL"],
    type: "internship",
    domains: ["web", "ml"],
    featured: false,
    year: "2023",
    highlight: "+10–15% akurasi vs baseline",
    sourceAccess: "public", 
    githubUrl: "https://github.com/zidnizidannn/mufidaFarma.git",
  },
  {
    number: "06",
    name: "PLN Survey Data Pipeline",
    description: "Validasi & pemrosesan data Survey Pemutakhiran PLN — akurasi ±95%.",
    detail:
      "Pipeline pengolahan data massal untuk Survey Pemutakhiran PLN. " +
      "Memvalidasi, membersihkan, dan merekonsiliasi data lapangan dari ribuan titik survei. " +
      "Frontend React.js + Tailwind untuk dashboard monitoring status validasi, " +
      "backend YII2 untuk batch processing dan error reporting. " +
      "Peranku: junior programmer — pengembangan modul validasi dan troubleshooting data.",
    stack: ["PHP", "YII2", "MySQL", "React.js", "Tailwind CSS"],
    type: "internship",
    domains: ["web"],
    featured: false,
    year: "2024",
    highlight: "±95% akurasi · error input turun ±40%",
    sourceAccess: "private",   // project klien perusahaan
    // Foto dashboard — taruh di /public/projects/ lalu uncomment:
    // media: { kind: "gallery", images: [
    //   { src: "/projects/pln-dashboard.jpg", alt: "Dashboard monitoring", caption: "Validasi data real-time" },
    //   { src: "/projects/pln-data.jpg",      alt: "Data pipeline",        caption: "Tampilan proses validasi" },
    // ]},
  },
];

// ─────────────────────────────────────────────────────────
// PANDUAN ISI LINK SERTIFIKAT
// ─────────────────────────────────────────────────────────
// 1. Upload file sertifikat ke Google Drive
// 2. Klik kanan file → "Get link" → ubah akses ke "Anyone with the link"
// 3. Salin link, lalu ganti teks "GANTI_DENGAN_LINK_GDRIVE_SERTIFIKAT_..." di bawah
//
// Untuk CV:
// → Taruh file CV di /public/cv-dwi-maharani-purwati.pdf
// → Atau isi cvUrl di sini dengan link Google Drive PDF-nya
// ─────────────────────────────────────────────────────────

export const CV_URL = "/cv-dwi-maharani-purwati.pdf";
// Alternatif pakai GDrive:
// export const CV_URL = "https://drive.google.com/file/d/GANTI_DENGAN_ID_FILE_CV/view";

export const certifications = [
  {
    year: 2024,
    title: "Bangkit Academy Cloud Computing Cohort",
    issuer: "Google, Tokopedia, Gojek & Traveloka",
    badge: "Distinction Graduate",
    // ↓ Ganti dengan link Google Drive sertifikat Bangkit kamu
    driveUrl: "https://drive.google.com/file/d/GANTI_DENGAN_ID_FILE_BANGKIT/view",
  },
  {
    year: 2024,
    title: "Alibaba Cloud Certified Associate",
    issuer: "Alibaba Cloud",
    badge: "ACA",
    // ↓ Ganti dengan link Google Drive sertifikat ACA kamu
    driveUrl: "https://drive.google.com/file/d/GANTI_DENGAN_ID_FILE_ACA/view",
  },
  {
    year: 2024,
    title: "Python for Business — Women in Tech",
    issuer: "Digital Talent Scholarship",
    badge: "Training",
    // ↓ Ganti dengan link Google Drive sertifikat Python kamu
    driveUrl: "https://drive.google.com/file/d/GANTI_DENGAN_ID_FILE_PYTHON/view",
  },
  {
    year: 2024,
    title: "Sertifikasi Kompetensi Junior Web Developer",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    badge: "BNSP Certified",
    // ↓ Ganti dengan link Google Drive sertifikat BNSP kamu
    driveUrl: "https://drive.google.com/file/d/GANTI_DENGAN_ID_FILE_BNSP/view",
  },
  {
    year: 2024,
    title: "Junior Web Developer",
    issuer: "Digital Talent Scholarship",
    badge: "Training",
    // ↓ Ganti dengan link Google Drive sertifikat Web Dev kamu
    driveUrl: "https://drive.google.com/file/d/GANTI_DENGAN_ID_FILE_WEBDEV/view",
  },
  {
    year: 2023,
    title: "Junior Network Administrator",
    issuer: "Digital Talent Scholarship",
    badge: "Training",
    // ↓ Ganti dengan link Google Drive sertifikat Network Admin kamu
    driveUrl: "https://drive.google.com/file/d/GANTI_DENGAN_ID_FILE_NETADMIN/view",
  },
];
