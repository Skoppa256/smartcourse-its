import type { Course, GraphData, AdjacencyList, PrerequisiteMap } from '../models/types';

export const COURSES: Course[] = [

  // Semester 1 (17 SKS)
  { id:  1, code: 'EF234103', name: 'Aljabar Linier',            credits: 3, semester: 1, type: 'wajib',  description: 'Linear Algebra' },
  { id:  2, code: 'EF234101', name: 'Dasar Pemrograman',         credits: 4, semester: 1, type: 'wajib',  description: 'Fundamental Programming' },
  { id:  3, code: 'SM234101', name: 'Kalkulus 1',                credits: 3, semester: 1, type: 'wajib',  description: 'Calculus 1' },
  { id:  4, code: 'EF234104', name: 'Sistem Basis Data',         credits: 4, semester: 1, type: 'wajib',  description: 'Database System' },
  { id:  5, code: 'EF234102', name: 'Sistem Digital',            credits: 3, semester: 1, type: 'wajib',  description: 'Digital System' },

  // Semester 2 (19 SKS)
  { id:  6, code: 'SM234201', name: 'Kalkulus 2',                credits: 3, semester: 2, type: 'wajib',  description: 'Calculus 2' },
  { id:  7, code: 'EF234204', name: 'Komputasi Numerik',         credits: 3, semester: 2, type: 'wajib',  description: 'Numerical Computation' },
  { id:  8, code: 'EF234203', name: 'Organisasi Komputer',       credits: 3, semester: 2, type: 'wajib',  description: 'Computer Organization' },
  { id:  9, code: 'EE234101', name: 'Pengantar Teknologi Elektro dan Informatika Cerdas', credits: 2, semester: 2, type: 'wajib', description: 'Intro to Intelligence Electrical and Informatics' },
  { id: 10, code: 'EF234202', name: 'Sistem Operasi',            credits: 4, semester: 2, type: 'wajib',  description: 'Operating System' },
  { id: 11, code: 'EF234201', name: 'Struktur Data',             credits: 4, semester: 2, type: 'wajib',  description: 'Data Structure' },

  // Semester 3 (21 SKS)
  { id: 12, code: 'EF234303', name: 'Jaringan Komputer',         credits: 4, semester: 3, type: 'wajib',  description: 'Computer Network' },
  { id: 13, code: 'EK234201', name: 'Konsep Kecerdasan Artifisial', credits: 3, semester: 3, type: 'wajib', description: 'Artificial Intelligence Concepts' },
  { id: 14, code: 'EF234307', name: 'Konsep Pengembangan Perangkat Lunak', credits: 2, semester: 3, type: 'wajib', description: 'Software Development Principles' },
  { id: 15, code: 'EF234305', name: 'Matematika Diskrit',        credits: 3, semester: 3, type: 'wajib',  description: 'Discrete Mathematics' },
  { id: 16, code: 'EF234302', name: 'Pemrograman Berorientasi Objek', credits: 3, semester: 3, type: 'wajib', description: 'Object Oriented Programming' },
  { id: 17, code: 'EF234301', name: 'Pemrograman Web',           credits: 3, semester: 3, type: 'wajib',  description: 'Web Programming' },
  { id: 18, code: 'EF234304', name: 'Teori Graf',                credits: 3, semester: 3, type: 'wajib',  description: 'Graph Theory' },

  // Semester 4 (20 SKS)
  { id: 19, code: 'EF234404', name: 'Manajemen Basis Data',      credits: 3, semester: 4, type: 'wajib',  description: 'Database Management' },
  { id: 20, code: 'EF234403', name: 'Otomata',                   credits: 2, semester: 4, type: 'wajib',  description: 'Automata' },
  { id: 21, code: 'EF234406', name: 'Pembelajaran Mesin',        credits: 3, semester: 4, type: 'wajib',  description: 'Machine Learning' },
  { id: 22, code: 'EF234401', name: 'Pemrograman Jaringan',      credits: 3, semester: 4, type: 'wajib',  description: 'Network Programming' },
  { id: 23, code: 'EF234405', name: 'Perancangan dan Analisis Algoritma', credits: 3, semester: 4, type: 'wajib', description: 'Algorithm Design and Analysis' },
  { id: 24, code: 'ER234301', name: 'Perancangan Perangkat Lunak', credits: 3, semester: 4, type: 'wajib', description: 'Software Design' },
  { id: 25, code: 'EF234402', name: 'Probabilitas dan Statistik', credits: 3, semester: 4, type: 'wajib', description: 'Probabilistic and Statistic' },

  // Semester 5 — electives (pilihan)
  { id: 26, code: 'EF234518', name: 'Data Mining',               credits: 3, semester: 5, type: 'pilihan', description: 'Data Mining' },
  { id: 27, code: 'EF234504', name: 'Grafika Komputer',          credits: 3, semester: 5, type: 'pilihan', description: 'Computer Graphics' },
  { id: 28, code: 'EF234507', name: 'Jaringan Nirkabel',         credits: 3, semester: 5, type: 'pilihan', description: 'Wireless Network' },
  { id: 29, code: 'EF234502', name: 'Keamanan Informasi',        credits: 3, semester: 5, type: 'pilihan', description: 'Information Security' },
  { id: 30, code: 'EF234512', name: 'Manajemen Proyek Perangkat Lunak', credits: 3, semester: 5, type: 'pilihan', description: 'Software Project Management' },
  { id: 31, code: 'EF234503', name: 'Pemodelan dan Simulasi',    credits: 3, semester: 5, type: 'pilihan', description: 'Modeling and Simulation' },
  { id: 32, code: 'EF234501', name: 'Pemrograman Berbasis Kerangka Kerja', credits: 3, semester: 5, type: 'pilihan', description: 'Framework-based Programming' },
  { id: 33, code: 'EF234509', name: 'Pemrograman Kompetitif',    credits: 3, semester: 5, type: 'pilihan', description: 'Competitive Programming' },
  { id: 34, code: 'EF234517', name: 'Pengolahan Citra dan Visi Komputer', credits: 3, semester: 5, type: 'pilihan', description: 'Image Processing and Computer Vision' },
  { id: 35, code: 'EF234515', name: 'Rekayasa Kebutuhan',        credits: 3, semester: 5, type: 'pilihan', description: 'Requirement Engineering' },
  { id: 36, code: 'EF234505', name: 'Rekayasa Sistem Berbasis Pengetahuan', credits: 3, semester: 5, type: 'pilihan', description: 'Knowledge Based System Engineering' },
  { id: 37, code: 'EF234510', name: 'Riset Operasi',             credits: 3, semester: 5, type: 'pilihan', description: 'Research Operation' },
  { id: 38, code: 'EF234513', name: 'Sistem Enterprise',         credits: 3, semester: 5, type: 'pilihan', description: 'Enterprise Systems' },
  { id: 39, code: 'EF234508', name: 'Sistem Terdistribusi',      credits: 3, semester: 5, type: 'pilihan', description: 'Distributed Systems' },
  { id: 40, code: 'EF234514', name: 'Tata Kelola Teknologi Informasi', credits: 3, semester: 5, type: 'pilihan', description: 'IT Governance' },
  { id: 41, code: 'EF234511', name: 'Teknik Pengembangan Game',  credits: 3, semester: 5, type: 'pilihan', description: 'Game Development Techniques' },
  { id: 42, code: 'EF234506', name: 'Teknologi antar Jaringan',  credits: 3, semester: 5, type: 'pilihan', description: 'Network Technology' },

  // Semester 6 — wajib + electives
  { id: 43, code: 'UG234901', name: 'Agama',                     credits: 2, semester: 6, type: 'wajib',  description: 'Religion Studies' },
  { id: 44, code: 'UG234914', name: 'Bahasa Inggris',            credits: 2, semester: 6, type: 'wajib',  description: 'English' },
  { id: 45, code: 'EF234605', name: 'Capstone Project',          credits: 3, semester: 6, type: 'wajib',  description: 'Capstone Project' },
  { id: 46, code: 'EF234603', name: 'Kerja Praktik',             credits: 4, semester: 6, type: 'wajib',  description: 'Practical Work' },
  { id: 47, code: 'UG234913', name: 'Kewarganegaraan',           credits: 2, semester: 6, type: 'wajib',  description: 'Civics' },
  { id: 48, code: 'UG234915', name: 'Kewirausahaan Berbasis Teknologi', credits: 2, semester: 6, type: 'wajib', description: 'Technopreneurship' },
  { id: 49, code: 'EF234612', name: 'Animasi Komputer dan Pemodelan 3D', credits: 3, semester: 6, type: 'pilihan', description: 'Computer Animation and 3D Modeling' },
  { id: 50, code: 'EF234615', name: 'Audit Sistem',              credits: 3, semester: 6, type: 'pilihan', description: 'System Audit' },
  { id: 51, code: 'EF234616', name: 'Basis Data Terdistribusi',  credits: 3, semester: 6, type: 'pilihan', description: 'Distributed Database' },
  { id: 52, code: 'EF234619', name: 'Deep Learning',             credits: 3, semester: 6, type: 'pilihan', description: 'Deep Learning' },
  { id: 53, code: 'EF234614', name: 'Desain Pengalaman Pengguna', credits: 3, semester: 6, type: 'pilihan', description: 'User Experience Design' },
  { id: 54, code: 'EF234602', name: 'Interaksi Manusia dan Komputer', credits: 3, semester: 6, type: 'pilihan', description: 'Human and Computer Interaction' },
  { id: 55, code: 'EF234607', name: 'Keamanan Aplikasi',         credits: 3, semester: 6, type: 'pilihan', description: 'Application Security' },
  { id: 56, code: 'EF234606', name: 'Keamanan Jaringan',         credits: 3, semester: 6, type: 'pilihan', description: 'Network Security' },
  { id: 57, code: 'EF234604', name: 'Komputasi Bergerak',        credits: 3, semester: 6, type: 'pilihan', description: 'Mobile Computing' },
  { id: 58, code: 'ER234402', name: 'Konstruksi Perangkat Lunak', credits: 3, semester: 6, type: 'pilihan', description: 'Software Construction' },
  { id: 59, code: 'ER234503', name: 'Kualitas Perangkat Lunak',  credits: 3, semester: 6, type: 'pilihan', description: 'Software Quality' },
  { id: 60, code: 'EF234608', name: 'Pemrograman Berbasis Antarmuka', credits: 3, semester: 6, type: 'pilihan', description: 'Interface Programming' },
  { id: 61, code: 'EF234601', name: 'Pemrograman Perangkat Bergerak', credits: 3, semester: 6, type: 'pilihan', description: 'Mobile Programming' },
  { id: 62, code: 'EF234617', name: 'Sistem Informasi Geografis', credits: 3, semester: 6, type: 'pilihan', description: 'Geographical Information Systems' },
  { id: 63, code: 'EF234611', name: 'Teknik Peramalan',          credits: 3, semester: 6, type: 'pilihan', description: 'Forecasting Techniques' },
  { id: 64, code: 'EK234501', name: 'Text Mining',               credits: 3, semester: 6, type: 'pilihan', description: 'Text Mining' },

  // Semester 7 — wajib + electives
  { id: 65, code: 'EF234701', name: 'Etika Profesi',             credits: 2, semester: 7, type: 'wajib',  description: 'Professional Ethics' },
  { id: 66, code: 'EF234722', name: 'Magang',                    credits: 6, semester: 7, type: 'wajib',  description: 'Internship' },
  { id: 67, code: 'UG234911', name: 'Pancasila',                 credits: 2, semester: 7, type: 'wajib',  description: 'Pancasila' },
  { id: 68, code: 'EF234702', name: 'Proposal Tugas Akhir',      credits: 2, semester: 7, type: 'wajib',  description: 'Final Project Proposal' },
  { id: 69, code: 'UG234912', name: 'Bahasa Indonesia',          credits: 2, semester: 7, type: 'wajib',  description: 'Indonesian' },
  { id: 70, code: 'EF234708', name: 'Analisis Data Multivariat', credits: 3, semester: 7, type: 'pilihan', description: 'Multivariate Data Analysis' },
  { id: 71, code: 'ER234403', name: 'Arsitektur Perangkat Lunak', credits: 3, semester: 7, type: 'pilihan', description: 'Software Architecture' },
  { id: 72, code: 'EF234712', name: 'Big Data',                  credits: 3, semester: 7, type: 'pilihan', description: 'Big Data' },
  { id: 73, code: 'EF234705', name: 'Forensik Digital',          credits: 3, semester: 7, type: 'pilihan', description: 'Digital Forensic' },
  { id: 74, code: 'EF234704', name: 'Komputasi Awan',            credits: 3, semester: 7, type: 'pilihan', description: 'Cloud Computing' },
  { id: 75, code: 'EF234707', name: 'Pemrograman Data Sains Terapan', credits: 3, semester: 7, type: 'pilihan', description: 'Applied Data Science Programming' },
  { id: 76, code: 'EF234703', name: 'Teknologi IoT',             credits: 3, semester: 7, type: 'pilihan', description: 'IoT Technology' },

  // Semester 8 (5 SKS)
  { id: 77, code: 'EF234801', name: 'Tugas Akhir',               credits: 5, semester: 8, type: 'wajib',  description: 'Final Project' },
];

const PREREQ_EDGES: [number, number][] = [
  // Semester 2 <- Semester 1
  [ 6,  3], // Kalkulus 2 <- Kalkulus 1
  [ 7,  3], // Komputasi Numerik <- Kalkulus 1
  [ 7,  1], // Komputasi Numerik <- Aljabar Linier
  [ 8,  5], // Organisasi Komputer <- Sistem Digital
  [10,  2], // Sistem Operasi <- Dasar Pemrograman
  [10,  5], // Sistem Operasi <- Sistem Digital
  [11,  2], // Struktur Data <- Dasar Pemrograman

  // Semester 3 <- Semester 2
  [12, 10], // Jaringan Komputer <- Sistem Operasi
  [12, 11], // Jaringan Komputer <- Struktur Data
  [13, 11], // Konsep Kecerdasan Artifisial <- Struktur Data
  [14, 11], // Konsep Pengembangan PL <- Struktur Data
  [15,  6], // Matematika Diskrit <- Kalkulus 2
  [15,  1], // Matematika Diskrit <- Aljabar Linier
  [16, 11], // PBO <- Struktur Data
  [17,  2], // Pemrograman Web <- Dasar Pemrograman
  [17,  4], // Pemrograman Web <- Sistem Basis Data
  [18, 15], // Teori Graf <- Matematika Diskrit
  [18, 11], // Teori Graf <- Struktur Data

  // Semester 4 <- Semester 3
  [19,  4], // Manajemen Basis Data <- Sistem Basis Data
  [19, 16], // Manajemen Basis Data <- PBO
  [20, 15], // Otomata <- Matematika Diskrit
  [20, 18], // Otomata <- Teori Graf
  [21, 13], // Pembelajaran Mesin <- Konsep KA
  [22, 12], // Pemrograman Jaringan <- Jaringan Komputer
  [22, 16], // Pemrograman Jaringan <- PBO
  [23, 11], // DAA <- Struktur Data
  [23, 15], // DAA <- Matematika Diskrit
  [23, 18], // DAA <- Teori Graf
  [24, 14], // Perancangan PL <- Konsep Pengembangan PL
  [24, 16], // Perancangan PL <- PBO
  [25, 15], // Probabilitas <- Matematika Diskrit
  [25,  6], // Probabilitas <- Kalkulus 2

  // Semester 5 <- Semester 4
  [26, 21], // Data Mining <- Pembelajaran Mesin
  [26, 19], // Data Mining <- Manajemen Basis Data
  [27, 16], // Grafika Komputer <- PBO
  [28, 22], // Jaringan Nirkabel <- Pemrograman Jaringan
  [29, 22], // Keamanan Informasi <- Pemrograman Jaringan
  [30, 24], // Manajemen Proyek PL <- Perancangan PL
  [31, 25], // Pemodelan dan Simulasi <- Probabilitas
  [32, 17], // Pemrograman Berbasis Kerangka Kerja <- Pemrograman Web
  [32, 16], // Pemrograman Berbasis Kerangka Kerja <- PBO
  [33, 23], // Pemrograman Kompetitif <- DAA
  [34, 13], // Pengolahan Citra <- Konsep KA
  [34, 21], // Pengolahan Citra <- Pembelajaran Mesin
  [35, 24], // Rekayasa Kebutuhan <- Perancangan PL
  [36, 13], // Rekayasa Sistem Berbasis Pengetahuan <- Konsep KA
  [37, 25], // Riset Operasi <- Probabilitas
  [38, 19], // Sistem Enterprise <- Manajemen Basis Data
  [39, 22], // Sistem Terdistribusi <- Pemrograman Jaringan
  [40, 19], // Tata Kelola TI <- Manajemen Basis Data
  [41, 16], // Teknik Pengembangan Game <- PBO
  [42, 22], // Teknologi antar Jaringan <- Pemrograman Jaringan

  // Semester 6 <- Semester 5
  [45, 24], // Capstone Project <- Perancangan PL
  [45, 23], // Capstone Project <- DAA
  [46, 12], // Kerja Praktik <- Jaringan Komputer
  [46, 23], // Kerja Praktik <- DAA
  [49, 27], // Animasi Komputer & 3D <- Grafika Komputer
  [50, 40], // Audit Sistem <- Tata Kelola TI
  [51, 38], // Basis Data Terdistribusi <- Sistem Enterprise
  [51, 39], // Basis Data Terdistribusi <- Sistem Terdistribusi
  [52, 26], // Deep Learning <- Data Mining
  [52, 34], // Deep Learning <- Pengolahan Citra
  [53, 35], // Desain Pengalaman Pengguna <- Rekayasa Kebutuhan
  [54, 16], // Interaksi Manusia Komputer <- PBO
  [55, 29], // Keamanan Aplikasi <- Keamanan Informasi
  [56, 29], // Keamanan Jaringan <- Keamanan Informasi
  [57, 22], // Komputasi Bergerak <- Pemrograman Jaringan
  [58, 24], // Konstruksi PL <- Perancangan PL
  [59, 35], // Kualitas PL <- Rekayasa Kebutuhan
  [60, 32], // Pemrograman Berbasis Antarmuka <- Pemrograman Berbasis Kerangka Kerja
  [61, 57], // Pemrograman Perangkat Bergerak <- Komputasi Bergerak
  [62, 19], // Sistem Informasi Geografis <- Manajemen Basis Data
  [63, 25], // Teknik Peramalan <- Probabilitas
  [64, 26], // Text Mining <- Data Mining

  // Semester 7 <- Semester 6
  [66, 46], // Magang <- Kerja Praktik
  [68, 45], // Proposal Tugas Akhir <- Capstone Project
  [70, 26], // Analisis Data Multivariat <- Data Mining
  [70, 63], // Analisis Data Multivariat <- Teknik Peramalan
  [71, 58], // Arsitektur PL <- Konstruksi PL
  [72, 51], // Big Data <- Basis Data Terdistribusi
  [73, 56], // Forensik Digital <- Keamanan Jaringan
  [74, 39], // Komputasi Awan <- Sistem Terdistribusi
  [75, 52], // Pemrograman Data Sains Terapan <- Deep Learning
  [76, 57], // Teknologi IoT <- Komputasi Bergerak

  // Semester 8 <- Semester 7
  [77, 68], // Tugas Akhir <- Proposal Tugas Akhir
  [77, 66], // Tugas Akhir <- Magang
];

export function buildGraph(): GraphData {
  const graph: AdjacencyList        = {};
  const prerequisites: PrerequisiteMap = {};

  COURSES.forEach(c => { graph[c.id] = []; prerequisites[c.id] = []; });

  PREREQ_EDGES.forEach(([courseId, requiresId]) => {
    graph[requiresId].push(courseId);
    prerequisites[courseId].push(requiresId);
  });

  // Implicit semester-gate prerequisites:
  // Courses with no explicit prereqs in semester > 1 must require all wajib courses
  // from the most recent prior semester that has any wajib courses.
  // (semester 5 has only pilihan, so sem-6 courses gate on sem 4.)
  const wajibBySem: Record<number, number[]> = {};
  COURSES.forEach(c => {
    if (c.type === 'wajib') {
      if (!wajibBySem[c.semester]) wajibBySem[c.semester] = [];
      wajibBySem[c.semester].push(c.id);
    }
  });

  COURSES.forEach(course => {
    if (course.semester <= 1 || prerequisites[course.id].length > 0) return;
    let gateSem = 0;
    for (let s = course.semester - 1; s >= 1; s--) {
      if (wajibBySem[s]?.length) { gateSem = s; break; }
    }
    if (gateSem === 0) return;
    for (const prereqId of wajibBySem[gateSem]) {
      graph[prereqId].push(course.id);
      prerequisites[course.id].push(prereqId);
    }
  });

  return {
    courses: COURSES,
    courseMap: new Map(COURSES.map(c => [c.id, c])),
    graph,
    prerequisites,
  };
}