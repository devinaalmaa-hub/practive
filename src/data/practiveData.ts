export const PRACTIVE_APP_URL = 'https://practive-nine.vercel.app/';

export type CareerStage = 'Mahasiswa Komunikasi' | 'Fresh Graduate' | 'Praktisi Junior';
export type SessionMode = 'Semua Mode' | 'Online' | 'Tatap Muka';
export type TrackCategory = 'Semua Jalur' | 'Korporasi & Agensi' | 'Publik & Kebijakan' | 'Digital & Strategi';

export interface AssociationInfo {
  code: string;
  fullName: string;
  focus: string;
}

export interface SpecialtyTrack {
  id: string;
  name: string;
  category: Exclude<TrackCategory, 'Semua Jalur'>;
  summary: string;
  sampleTopics: string[];
  mentorCount: number;
  featuredMentor: string;
}

export interface MentorSpotlight {
  id: string;
  name: string;
  initials: string;
  role: string;
  organization: string;
  track: string;
  focusKey: string;
  affiliation: string;
  experienceYears: number;
  modeAvailability: 'Online' | 'Offline' | 'Online & Offline';
  offlineCity?: string;
  offlineAreaHint?: string;
  bio: string;
  topicsByStage: Record<CareerStage, string[]>;
  availableTimeSlots: string[];
  rating: number;
  reviewCount: number;
}

export interface TestimonialItem {
  id: string;
  reviewerName: string;
  reviewerStage: CareerStage;
  track: string;
  mentorName: string;
  tags: string[];
  comment: string;
  outcome: string;
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_STATS = [
  { value: '30+', label: 'Praktisi Senior Aktif', detail: 'Kementerian, BUMN, FMCG & Agensi' },
  { value: '12', label: 'Jalur Spesialisasi PR', detail: 'Dari Humas Publik hingga Tech PR' },
  { value: '8', label: 'Asosiasi Profesi Resmi', detail: 'PERHUMAS, APPRI, PRSI & lainnya' },
  { value: '6 Kota', label: 'Sesi Tatap Muka', detail: 'Jakarta, Bandung, Surabaya, Medan, Makassar, Bali' },
];

export const ASSOCIATIONS: AssociationInfo[] = [
  {
    code: 'PERHUMAS',
    fullName: 'Perhimpunan Hubungan Masyarakat Indonesia',
    focus: 'Asosiasi profesi humas tertua di Indonesia untuk standar etika & kompetensi PR.',
  },
  {
    code: 'APPRI',
    fullName: 'Asosiasi Perusahaan Public Relations Indonesia',
    focus: 'Himpunan agensi dan konsultan PR strategis berskala nasional dan multinasional.',
  },
  {
    code: 'PRSI',
    fullName: 'Public Relations Society of Indonesia',
    focus: 'Jejaring praktisi PR korporasi, manajemen reputasi, krisis, dan public affairs.',
  },
  {
    code: 'IABC Indonesia',
    fullName: 'International Association of Business Communicators',
    focus: 'Komunitas global komunikator bisnis, komunikasi internal, dan pelaporan ESG.',
  },
  {
    code: 'IPRA Indonesia',
    fullName: 'International Public Relations Association',
    focus: 'Asosiasi praktisi PR internasional dengan fokus etika, krisis, dan reputasi global.',
  },
  {
    code: 'FORHUMAS BUMN',
    fullName: 'Forum Humas Badan Usaha Milik Negara',
    focus: 'Forum komunikasi strategis antar-perusahaan BUMN dan transformasi narasi publik.',
  },
  {
    code: 'BAKOHUMAS',
    fullName: 'Badan Koordinasi Hubungan Masyarakat',
    focus: 'Jejaring humas pemerintah pusat, kementerian, lembaga negara, dan pemda.',
  },
  {
    code: 'ISKI',
    fullName: 'Ikatan Sarjana Komunikasi Indonesia',
    focus: 'Asosiasi akademisi, peneliti, dan praktisi ilmu komunikasi di Indonesia.',
  },
];

export const SPECIALTY_TRACKS: SpecialtyTrack[] = [
  {
    id: 'humas-government',
    name: 'Humas Government',
    category: 'Publik & Kebijakan',
    summary: 'Diseminasi kebijakan publik, tata kelola PPID, serta persiapan karier Pranata Humas kementerian dan pemda.',
    sampleTopics: ['Strategi Komunikasi Kebijakan Publik', 'Tata Kelola PPID & Keterbukaan Informasi', 'Karier Pranata Humas & Magang Diskominfo'],
    mentorCount: 4,
    featuredMentor: 'Bramantyo Kusuma',
  },
  {
    id: 'humas-bumn',
    name: 'Humas BUMN',
    category: 'Publik & Kebijakan',
    summary: 'Komunikasi korporasi milik negara, proyek strategis nasional, dan keselarasan komunikasi kementerian.',
    sampleTopics: ['Narasi Korporasi & Layanan Publik BUMN', 'Koordinasi Krisis Operasional Daerah', 'Rekrutmen BUMN Jalur Komunikasi'],
    mentorCount: 3,
    featuredMentor: 'Siti Rahmawati Putri',
  },
  {
    id: 'media-relations',
    name: 'Media Relations',
    category: 'Korporasi & Agensi',
    summary: 'Penulisan siaran pers yang layak muat, manajemen wawancara doorstop, dan hubungan jangka panjang dengan redaksi.',
    sampleTopics: ['Menulis Press Release Layak Muat', 'Persiapan Media Visit & Press Gathering', 'Strategi Media Lokal & Regional'],
    mentorCount: 3,
    featuredMentor: 'Dimas Aditya Nugroho',
  },
  {
    id: 'corporate-pr',
    name: 'Corporate PR',
    category: 'Korporasi & Agensi',
    summary: 'Pengelolaan reputasi korporasi, annual report, executive messaging, dan pemetaan pemangku kepentingan.',
    sampleTopics: ['Manajemen Reputasi Perusahaan Multinasional', 'Menyusun Annual Report & Messaging', 'Portofolio Kandidat Junior Corporate Affairs'],
    mentorCount: 3,
    featuredMentor: 'Nadia Paramita',
  },
  {
    id: 'pr-agency-strategy',
    name: 'PR Agency & Strategy',
    category: 'Korporasi & Agensi',
    summary: 'Perancangan kampanye PR terintegrasi, bedah pitch deck klien, dan pengukuran KPI berbasis dampak.',
    sampleTopics: ['Bedah Pitch Deck & Proposal Kampanye PR', 'Menyusun KPI & Outcome Metrics', 'Ritme Kerja & Jenjang Karier di Agensi'],
    mentorCount: 3,
    featuredMentor: 'Reza Mahendra',
  },
  {
    id: 'crisis-issue',
    name: 'Crisis & Issue Management',
    category: 'Digital & Strategi',
    summary: 'Pemetaan isu sensitif pra-krisis, simulasi holding statement 2 jam pertama, dan pemulihan reputasi.',
    sampleTopics: ['Simulasi Penyusunan Holding Statement', 'Risk Radar & Early Warning Isu Publik', 'Respons Krisis di Media Sosial'],
    mentorCount: 3,
    featuredMentor: 'Ratna Dewi Kartika',
  },
  {
    id: 'digital-pr',
    name: 'Digital PR',
    category: 'Digital & Strategi',
    summary: 'Social listening, analisis sentimen warganet, kolaborasi KOL berbasis kredibilitas, dan earned media online.',
    sampleTopics: ['Social Listening & Analisis Sentimen', 'Perbedaan KPI Digital PR vs Marketing', 'Pemilihan KOL untuk Narasi Korporasi'],
    mentorCount: 2,
    featuredMentor: 'Farhan Hakim',
  },
  {
    id: 'public-affairs',
    name: 'Public Affairs',
    category: 'Publik & Kebijakan',
    summary: 'Dialog regulasi industri dengan pembuat kebijakan, penyusunan policy brief persuasif, dan etika advokasi.',
    sampleTopics: ['Government Relations & Pemetaan Regulator', 'Menyusun Policy Brief Persuasif', 'Komunikasi Asosiasi & Advokasi Publik'],
    mentorCount: 2,
    featuredMentor: 'Larasati Wijaya',
  },
  {
    id: 'csr-sustainability',
    name: 'CSR & Sustainability',
    category: 'Publik & Kebijakan',
    summary: 'Komunikasi program pemberdayaan komunitas, standar laporan keberlanjutan GRI, dan pencegahan greenwashing.',
    sampleTopics: ['Narasi Sustainability Report (GRI)', 'Komunikasi CSR Berbasis Dampak', 'Menghindari Klaim Greenwashing'],
    mentorCount: 2,
    featuredMentor: 'Yoga Pratama Santoso',
  },
  {
    id: 'event-protocol',
    name: 'Event & Protocol',
    category: 'Korporasi & Agensi',
    summary: 'Tata keprotokolan resmi, tata tempat VIP, koordinasi Liaison Officer, dan manajemen acara berskala nasional.',
    sampleTopics: ['Tata Keprotokolan & Tata Tempat VIP', 'Rundown & Contingency Plan Event', 'Koordinasi Media Center & Tamu Negara'],
    mentorCount: 2,
    featuredMentor: 'Tania Oktaviani',
  },
  {
    id: 'internal-comms',
    name: 'Internal Communications',
    category: 'Digital & Strategi',
    summary: 'Komunikasi perubahan organisasi, town hall direksi, program employee advocacy, dan kalender editorial internal.',
    sampleTopics: ['Strategi Change Management Communication', 'Merancang Town Hall & Newsletter Internal', 'Program Employee Advocacy di LinkedIn'],
    mentorCount: 2,
    featuredMentor: 'Kevin Setiawan',
  },
  {
    id: 'startup-tech-pr',
    name: 'Startup/Tech PR',
    category: 'Digital & Strategi',
    summary: 'Peluncuran fitur produk teknologi, founder thought leadership, dan kesiapan wawancara kerja tech PR.',
    sampleTopics: ['Product Launch PR & Founder Storytelling', 'Komunikasi Startup di Masa Efisiensi', 'Simulasi Case Study Interview Tech PR'],
    mentorCount: 3,
    featuredMentor: 'Anindya Lestari',
  },
];

export const ADVISOR_FOCUS_OPTIONS = [
  { id: 'Media Relations', label: 'Media Relations' },
  { id: 'Crisis & Issue Management', label: 'Crisis & Issue' },
  { id: 'Humas Government', label: 'Humas Government' },
  { id: 'Startup/Tech PR', label: 'Startup & Tech PR' },
  { id: 'PR Agency & Strategy', label: 'PR Agency & Pitching' },
  { id: 'Corporate PR', label: 'Corporate PR & ESG' },
];

export const MENTOR_ROSTER: MentorSpotlight[] = [
  {
    id: 'mentor-3',
    name: 'Dimas Aditya Nugroho',
    initials: 'DA',
    role: 'Media Relations Lead',
    organization: 'PT Bank Central Asia Tbk',
    track: 'Media Relations',
    focusKey: 'Media Relations',
    affiliation: 'PERHUMAS',
    experienceYears: 10,
    modeAvailability: 'Online & Offline',
    offlineCity: 'Jakarta Pusat',
    offlineAreaHint: 'Area Thamrin / Sudirman, Jakarta Pusat',
    bio: 'Menangani relasi redaksi nasional, penulisan siaran pers korporasi perbankan, serta persiapan wawancara media bagi eksekutif.',
    topicsByStage: {
      'Mahasiswa Komunikasi': ['Bedah struktur siaran pers untuk lomba & tugas kampus', 'Cara menentukan angle berita agar dilirik editor media'],
      'Fresh Graduate': ['Menyusun portofolio tulisan PR & simulasi tes press release', 'Etika komunikasi awal dengan jurnalis saat magang'],
      'Praktisi Junior': ['Review angle siaran pers aktif dan pitch ke desk media', 'Persiapan media visit & manajemen doorstop interview'],
    },
    availableTimeSlots: ['09:30 WIB', '12:00 WIB', '17:00 WIB', '19:00 WIB'],
    rating: 4.8,
    reviewCount: 22,
  },
  {
    id: 'mentor-6',
    name: 'Ratna Dewi Kartika',
    initials: 'RK',
    role: 'Principal Crisis Advisor',
    organization: 'Karsa Reputasi Indonesia',
    track: 'Crisis & Issue Management',
    focusKey: 'Crisis & Issue Management',
    affiliation: 'PRSI',
    experienceYears: 15,
    modeAvailability: 'Online & Offline',
    offlineCity: 'Jakarta Selatan',
    offlineAreaHint: 'Area Kuningan / Setiabudi, Jakarta Selatan',
    bio: 'Spesialis penanganan krisis reputasi, pemetaan isu sensitif pra-krisis, simulasi holding statement 2 jam pertama, dan pemulihan kepercayaan publik.',
    topicsByStage: {
      'Mahasiswa Komunikasi': ['Bedah studi kasus krisis brand Indonesia untuk skripsi & lomba', 'Mengenali anatomi isu sebelum berubah menjadi krisis'],
      'Fresh Graduate': ['Simulasi menyusun holding statement dalam skenario tertekan', 'Kesalahan umum pemula dalam merespons sentimen negatif'],
      'Praktisi Junior': ['Simulasi respons krisis 30 menit & alur eskalasi direksi', 'Menyusun Risk Radar & protokol komunikasi media sosial'],
    },
    availableTimeSlots: ['09:00 WIB', '14:00 WIB', '16:30 WIB'],
    rating: 5.0,
    reviewCount: 25,
  },
  {
    id: 'mentor-1',
    name: 'Bramantyo Kusuma',
    initials: 'BK',
    role: 'Kepala Biro Komunikasi Publik',
    organization: 'Kementerian Koordinator Bidang Perekonomian RI',
    track: 'Humas Government',
    focusKey: 'Humas Government',
    affiliation: 'PERHUMAS',
    experienceYears: 14,
    modeAvailability: 'Online & Offline',
    offlineCity: 'Jakarta Pusat',
    offlineAreaHint: 'Area Lapangan Banteng / Menteng, Jakarta Pusat',
    bio: 'Memimpin diseminasi kebijakan ekonomi nasional, tata kelola PPID, serta penyusunan narasi publik lintas kementerian dan lembaga.',
    topicsByStage: {
      'Mahasiswa Komunikasi': ['Persiapan magang kehumasan kementerian & riset kebijakan publik', 'Memahami peran Humas Pemerintah vs Humas Korporasi'],
      'Fresh Graduate': ['Karier Pranata Humas, jalur CPNS/PPPK, dan kompetensi wajib', 'Cara merangkum kebijakan kompleks menjadi rilis ramah publik'],
      'Praktisi Junior': ['Tata kelola PPID & strategi diseminasi lintas lembaga', 'Menangani klarifikasi informasi publik secara cepat dan akurat'],
    },
    availableTimeSlots: ['09:00 WIB', '13:30 WIB', '16:00 WIB', '19:30 WIB'],
    rating: 4.9,
    reviewCount: 28,
  },
  {
    id: 'mentor-12',
    name: 'Anindya Lestari',
    initials: 'AL',
    role: 'Head of Communications & PR',
    organization: 'GoTo Financial',
    track: 'Startup/Tech PR',
    focusKey: 'Startup/Tech PR',
    affiliation: 'APPRI',
    experienceYears: 8,
    modeAvailability: 'Online & Offline',
    offlineCity: 'Jakarta Selatan',
    offlineAreaHint: 'Area Blok M / Kebayoran Baru, Jakarta Selatan',
    bio: 'Membangun fungsi PR dari tahap pertumbuhan awal hingga perusahaan teknologi publik, peluncuran fitur produk, dan storytelling founder.',
    topicsByStage: {
      'Mahasiswa Komunikasi': ['Memahami ritme kerja Tech PR dan bedah portofolio magang startup', 'Cara mengemas fitur teknologi menjadi cerita yang relevan bagi media'],
      'Fresh Graduate': ['Review CV & simulasi case study interview posisi Tech PR', 'Membedakan peran Product PR, Corporate PR, dan Brand Marketing'],
      'Praktisi Junior': ['Merancang strategi Product Launch PR & founder thought leadership', 'Komunikasi startup di fase efisiensi dan ekspansi produk'],
    },
    availableTimeSlots: ['10:00 WIB', '14:00 WIB', '18:30 WIB', '20:00 WIB'],
    rating: 4.9,
    reviewCount: 27,
  },
  {
    id: 'mentor-5',
    name: 'Reza Mahendra',
    initials: 'RM',
    role: 'Managing Partner',
    organization: 'Maverick & Co. Strategic PR Jakarta',
    track: 'PR Agency & Strategy',
    focusKey: 'PR Agency & Strategy',
    affiliation: 'APPRI',
    experienceYears: 11,
    modeAvailability: 'Online & Offline',
    offlineCity: 'Jakarta Selatan',
    offlineAreaHint: 'Area Kemang / Cipete, Jakarta Selatan',
    bio: 'Merancang kampanye komunikasi terintegrasi, pitching deck klien korporasi maupun teknologi, serta memimpin tim konsultan di agensi anggota APPRI.',
    topicsByStage: {
      'Mahasiswa Komunikasi': ['Bedah struktur objective & measurement untuk tim lomba PR', 'Mengenal alur kerja account team di PR agency'],
      'Fresh Graduate': ['Cara lolos rekrutmen Associate Consultant di PR Agency', 'Menyusun deck kampanye PR yang runtut dan logis'],
      'Praktisi Junior': ['Bedah pitch deck klien & pengukuran outcome metrics (non-AVE)', 'Client servicing dan manajemen ekspektasi pemangku kepentingan'],
    },
    availableTimeSlots: ['11:00 WIB', '15:30 WIB', '18:30 WIB', '20:00 WIB'],
    rating: 4.8,
    reviewCount: 31,
  },
  {
    id: 'mentor-4',
    name: 'Nadia Paramita',
    initials: 'NP',
    role: 'Head of Corporate Affairs',
    organization: 'PT Unilever Indonesia Tbk',
    track: 'Corporate PR',
    focusKey: 'Corporate PR',
    affiliation: 'PERHUMAS',
    experienceYears: 13,
    modeAvailability: 'Online',
    bio: 'Memimpin reputasi korporasi FMCG multinasional, pelaporan tahunan, dan integrasi brand trust di tingkat direksi maupun pemangku kepentingan.',
    topicsByStage: {
      'Mahasiswa Komunikasi': ['Ekspektasi perusahaan multinasional terhadap mahasiswa komunikasi', 'Menghubungkan isu keberlanjutan (ESG) dengan reputasi merek'],
      'Fresh Graduate': ['Audit portofolio kandidat junior Corporate Affairs & Management Trainee', 'Menyusun narasi dampak korporasi untuk wawancara kerja'],
      'Praktisi Junior': ['Stakeholder mapping korporasi dan penyusunan executive messaging', 'Integrasi narasi Annual Report dengan komunikasi publik'],
    },
    availableTimeSlots: ['10:00 WIB', '15:00 WIB', '19:00 WIB'],
    rating: 4.9,
    reviewCount: 19,
  },
];

export const MENTEE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testi-1',
    reviewerName: 'Raka Pratama',
    reviewerStage: 'Fresh Graduate',
    track: 'Humas Government',
    mentorName: 'Bramantyo Kusuma',
    tags: ['Studi Kasus Relevan', 'Insight Industri Mendalam'],
    comment: 'Sebelumnya saya bingung bagaimana membedakan struktur rilis pemerintah dan korporasi. Dalam 45 menit, Mas Bram membedah langsung draf rilis saya dan menjelaskan alur kerja Pranata Humas.',
    outcome: 'Lolos seleksi magang komunikasi publik kementerian 3 minggu setelah sesi.',
    date: 'Desember 2026',
  },
  {
    id: 'testi-2',
    reviewerName: 'Clarissa Tania',
    reviewerStage: 'Praktisi Junior',
    track: 'Media Relations',
    mentorName: 'Dimas Aditya Nugroho',
    tags: ['Komunikatif', 'Praktis & Aplikatif'],
    comment: 'Review angle press release langsung di tempat. Mas Dimas menunjukkan persis bagian lead mana yang terlalu promosional dan bagaimana mengubahnya agar layak muat di meja editor.',
    outcome: 'Siaran pers produk kuartal IV berhasil dimuat di 7 media nasional.',
    date: 'November 2026',
  },
  {
    id: 'testi-3',
    reviewerName: 'Keisha Azzahra',
    reviewerStage: 'Mahasiswa Komunikasi',
    track: 'PR Agency & Strategy',
    mentorName: 'Reza Mahendra',
    tags: ['Strategi Tajam', 'Studi Kasus Relevan'],
    comment: 'Tim lomba PR kami awalnya terjebak menghitung metrik vanity. Mas Reza membantu merombak bagian objective dan outcome measurement deck agar logis dan terukur.',
    outcome: 'Proposal tim melaju ke babak final kompetisi PR tingkat nasional.',
    date: 'Desember 2026',
  },
  {
    id: 'testi-4',
    reviewerName: 'Yusuf Maulana',
    reviewerStage: 'Fresh Graduate',
    track: 'Startup/Tech PR',
    mentorName: 'Anindya Lestari',
    tags: ['Studi Kasus Relevan', 'Strategi Tajam'],
    comment: 'Simulasi case study interview tech startup bareng Mbak Anin sangat akurat. Saya dilatih menyusun strategi peluncuran fitur sekaligus mengantisipasi pertanyaan kritis panelis.',
    outcome: 'Lolos tahap wawancara user untuk posisi Junior PR Associate.',
    date: 'Desember 2026',
  },
  {
    id: 'testi-5',
    reviewerName: 'Aulia Rahman',
    reviewerStage: 'Praktisi Junior',
    track: 'Crisis & Issue Management',
    mentorName: 'Ratna Dewi Kartika',
    tags: ['Strategi Tajam', 'Insight Industri Mendalam'],
    comment: 'Simulasi skenario krisis 30 menit bersama Bu Ratna membuat saya paham prioritas komunikasi pada 2 jam pertama saat isu sensitif mulai naik di media sosial.',
    outcome: 'Berhasil menyusun SOP eskalasi isu internal tim komunikasi perusahaan.',
    date: 'Desember 2026',
  },
  {
    id: 'testi-6',
    reviewerName: 'Salsa Nabila',
    reviewerStage: 'Mahasiswa Komunikasi',
    track: 'Digital PR',
    mentorName: 'Farhan Hakim',
    tags: ['Praktis & Aplikatif', 'Komunikatif'],
    comment: 'Penjelasan Mas Farhan sangat jernih dalam membedakan KPI Digital Marketing dengan Digital PR, lengkap dengan contoh cara membaca sentimen percakapan warganet.',
    outcome: 'Kerangka bab metodologi skripsi selesai lebih cepat dan disetujui dosen.',
    date: 'November 2026',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Siapa saja yang cocok mengikuti mentoring 1-on-1 di PRactive?',
    answer: 'PRactive dirancang khusus untuk mahasiswa ilmu komunikasi yang sedang menyiapkan lomba, skripsi, atau magang; fresh graduate yang mempersiapkan CV serta wawancara kerja; dan praktisi PR junior (0–3 tahun pengalaman) yang menghadapi tantangan kasus nyata di kantor maupun agensi.',
  },
  {
    id: 'faq-2',
    question: 'Bagaimana kualitas dan latar belakang mentor di PRactive dikurasi?',
    answer: 'Seluruh 30+ mentor di PRactive adalah praktisi aktif di level manajerial hingga pimpinan (Head of Corporate Affairs, Kepala Biro Komunikasi, Managing Partner agensi) yang terafiliasi dengan 8 asosiasi profesi resmi: PERHUMAS, APPRI, PRSI, IABC Indonesia, IPRA Indonesia, FORHUMAS BUMN, BAKOHUMAS, dan ISKI.',
  },
  {
    id: 'faq-3',
    question: 'Bagaimana alur booking jadwal dan persiapan sebelum sesi dimulai?',
    answer: 'Setelah masuk ke aplikasi PRactive, kamu dapat memfilter mentor berdasarkan 12 jalur spesialisasi, asosiasi, kota, atau mode sesi. Pilih slot waktu WIB dan durasi (30, 45, atau 60 menit), lalu isi kolom Brief Kasus agar mentor mempelajari konteks masalahmu sebelum diskusi dimulai.',
  },
  {
    id: 'faq-4',
    question: 'Apakah sesi mentoring bisa dilakukan secara tatap muka (offline)?',
    answer: 'Ya. Selain sesi Online yang fleksibel dari mana saja, banyak praktisi PRactive membuka opsi Offline di 6 kota utama: Jakarta, Bandung, Surabaya, Medan, Makassar, dan Bali dengan area pertemuan yang tertera jelas pada profil mentor.',
  },
  {
    id: 'faq-5',
    question: 'Apa yang didapatkan mentee setelah sesi konsultasi berakhir?',
    answer: 'Setelah konsultasi 1-on-1 selesai, mentor menuliskan Session Summary berisi poin evaluasi utama dan langkah tindak lanjut konkret yang tersimpan rapi di riwayat jadwalmu. Kamu juga dapat memberikan ulasan terverifikasi untuk membantu mentee lainnya.',
  },
  {
    id: 'faq-6',
    question: 'Bagaimana cara langsung masuk dan menjadwalkan sesi di PRactive?',
    answer: 'Klik tombol "Masuk PRactive" atau "Booking Sesi di PRactive" pada halaman ini untuk langsung diarahkan ke aplikasi web PRactive, membuat akun mentee dalam hitungan detik, dan memilih jadwal konsultasi pertamamu.',
  },
];
