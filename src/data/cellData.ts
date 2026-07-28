import { OrganelleInfo, QuizQuestion } from '../types';

export const LEARNING_OBJECTIVES = [
  {
    title: "1. Pemahaman Struktur Organel Sel",
    desc: "Peserta didik mampu mengidentifikasi, membandingkan, dan menganalisis komponen organel serta fungsi spesifik pada sel hewan dan sel tumbuhan secara tepat.",
    icon: "Dna"
  },
  {
    title: "2. Analisis Mekanisme Transpor Membran",
    desc: "Peserta didik dapat memprediksi pergerakan molekul air dan zat terlarut (osmosis & difusi) berdasarkan gradien konsentrasi dan kondisi tonisitas larutan.",
    icon: "ArrowRightLeft"
  },
  {
    title: "3. Fenomena Krenasi, Lisis, Plasmolisis & Turgid",
    desc: "Peserta didik dapat menganalisis respons fisiologis sel hewan dan tumbuhan saat berada dalam lingkungan larutan hipotonik, isotonik, dan hipertonik.",
    icon: "Activity"
  },
  {
    title: "4. Bioenergetika & Metabolisme Seluler",
    desc: "Peserta didik mampu mengorelasikan peran mitokondria dan kloroplas dalam proses konversi energi seluler (Respirasi Sel & Fotosintesis).",
    icon: "Zap"
  },
  {
    title: "5. Keterampilan Kerja Ilmiah (LKPD Digital)",
    desc: "Peserta didik mampu melakukan simulasi eksperimen digital, mencatat variabel terikat/bebas, menyajikan data pengamatan, dan menyimpulkan hasil analisis secara ilmiah.",
    icon: "FileSpreadsheet"
  }
];

export const ORGANELLES: OrganelleInfo[] = [
  {
    id: "nukleus",
    name: "Nukleus (Inti Sel)",
    function: "Pusat pengendali seluruh aktivitas sel dan tempat penyimpanan materi genetik (DNA/Kromosom).",
    presentInAnimal: true,
    presentInPlant: true,
    color: "#a855f7", // purple
    icon: "CircleDot",
    description: "Memiliki membran ganda berkori (pori nukleus) dan nukleolus yang berfungsi menyintesis RNA ribosomal (rRNA)."
  },
  {
    id: "mitokondria",
    name: "Mitokondria",
    function: "Dapur energi sel; tempat berlangsungnya respirasi seluler aerob untuk menghasilkan ATP.",
    presentInAnimal: true,
    presentInPlant: true,
    color: "#f97316", // orange
    icon: "Zap",
    description: "Memiliki membran dalam berlekuk-lekuk (krista) untuk memperluas area permukaan tempat rantai transpor elektron metabolisme."
  },
  {
    id: "kloroplas",
    name: "Kloroplas",
    function: "Tempat fotosintesis; mengubah energi cahaya matahari menjadi energi kimia (glukosa).",
    presentInAnimal: false,
    presentInPlant: true,
    color: "#22c55e", // green
    icon: "SunMedium",
    description: "Mengandung pigmen klorofil dan struktur tilakoid/grana yang menyerap gelombang cahaya matahari."
  },
  {
    id: "ribosom",
    name: "Ribosom",
    function: "Tempat sintesis protein dengan menerjemahkan kode genetik mRNA.",
    presentInAnimal: true,
    presentInPlant: true,
    color: "#ec4899", // pink
    icon: "Boxes",
    description: "Organel non-membran yang dapat menempel pada Retikulum Endoplasma Kasar atau melayang bebas di sitosol."
  },
  {
    id: "re",
    name: "Retikulum Endoplasma (RE)",
    function: "RE Kasar: Transportasi protein sintesis; RE Halus: Sintesis lipid dan detoksifikasi racun.",
    presentInAnimal: true,
    presentInPlant: true,
    color: "#06b6d4", // cyan
    icon: "Network",
    description: "Sistem membran berlipat-lipat yang terhubung langsung dengan membran luar nukleus."
  },
  {
    id: "golgi",
    name: "Badan Golgi (DikTIosom)",
    function: "Memproses, memodifikasi, mengemas, dan mendistribusikan molekul protein/lipid untuk sekresi.",
    presentInAnimal: true,
    presentInPlant: true,
    color: "#eab308", // yellow
    icon: "PackageCheck",
    description: "Terdiri atas kantung-kantung pipih bermembran yang dipanggil sisterna."
  },
  {
    id: "lisosom",
    name: "Lisosom",
    function: "Pencernaan intraseluler, autofagi (merusak organel tua), dan autolisis.",
    presentInAnimal: true,
    presentInPlant: false,
    color: "#ef4444", // red
    icon: "ShieldAlert",
    description: "Vesikel yang kaya akan enzim hidrolitik asam (seperti protease dan lipase)."
  },
  {
    id: "vakuola",
    name: "Vakuola",
    function: "Penyimpanan cadangan makanan, pigmen, sisa metabolisme, serta menjaga tekanan turgor.",
    presentInAnimal: false, // very small in animals if any
    presentInPlant: true,
    color: "#3b82f6", // blue
    icon: "Droplets",
    description: "Pada sel tumbuhan matang, vakuola sentral berukuran sangat besar dikelilingi membran tonoplas."
  },
  {
    id: "dinding_sel",
    name: "Dinding Sel",
    function: "Memberi bentuk kaku, dukungan mekanis, dan perlindungan osmotik pada sel tumbuhan.",
    presentInAnimal: false,
    presentInPlant: true,
    color: "#10b981", // emerald
    icon: "Box",
    description: "Tersusun atas serat selulosa, hemiselulosa, dan pektin."
  },
  {
    id: "membran_sel",
    name: "Membran Sel (Plasmalema)",
    function: "Mengatur lalu lintas zat masuk dan keluar sel (selektif permeabel).",
    presentInAnimal: true,
    presentInPlant: true,
    color: "#6366f1", // indigo
    icon: "Layers",
    description: "Struktur fosfolipid bilayer yang disisipi protein integral, protein perifer, dan kolesterol."
  }
];

export const BIOLOGY_MATERIALS = [
  {
    id: "teori_sel",
    title: "1. Konsep Dasar Teori Sel & Hirarki Organisasi",
    content: `
Sel adalah unit struktural dan fungsional terkecil dari makhluk hidup. Teori sel modern menyatakan:
1. Semua organisme hidup tersusun atas satu atau lebih sel.
2. Sel merupakan unit dasar struktur dan fungsi pada seluruh organisme.
3. Sel berasal dari sel yang sudah ada sebelumnya (*omnis cellula e cellula*) melalui proses pembelahan sel.

**Tipe Sel:**
- **Prokariotik**: Tidak memiliki membran inti (nukleus sejati). Contoh: Bakteri dan Archaea.
- **Eukariotik**: Memiliki membran inti dan organel bermembran. Contoh: Sel Hewan, Tumbuhan, Jamur, dan Protista.
    `
  },
  {
    id: "hewan_vs_tumbuhan",
    title: "2. Komparasi Sel Hewan vs Sel Tumbuhan",
    content: `
Perbedaan utama antara sel hewan dan sel tumbuhan terletak pada organel pendukung batas luar dan organel energi:

* **Dinding Sel & Bentuk**: Sel tumbuhan memiliki dinding selulosa yang kaku sehingga bentuknya tetap. Sel hewan hanya memiliki membran sel yang fleksibel sehingga bentuknya dapat berubah-ubah.
* **Kloroplas**: Hanya dimiliki sel tumbuhan untuk mengolah energi foton matahari menjadi karbohidrat (Fotosintesis).
* **Vakuola**: Sel tumbuhan dewasa memiliki vakuola sentral berukuran besar yang menjaga tekanan turgor. Sel hewan memiliki vakuola kecil atau tidak ada sama sekali.
* **Sentriol / Sentrosom**: Membantu pembelahan sel pada sel hewan, umumnya tidak ditemukan pada tumbuhan tingkat tinggi.
* **Lisosom**: Sangat aktif pada sel hewan untuk autofagi dan destruksi makromolekul.
    `
  },
  {
    id: "transpor_membran",
    title: "3. Mekanisme Transpor Membran & Tonisitas Larutan",
    content: `
Membran sel bersifat *selektif permeabel* (semipermeabel). Transpor zat dikelompokkan menjadi:

**A. Transpor Pasif (Tanpa Menggunakan ATP):**
1. **Difusi Sederhana**: Perpindahan molekul terlarut dari daerah berkonsentrasi tinggi (hipertonik) ke konsentrasi rendah (hipotonik) hingga setimbang.
2. **Difusi Terfasilitasi**: Perpindahan molekul dengan bantuan protein pembawa (*carrier*) atau protein saluran (*channel*) pada membran (contoh: glukosa dan asam amino).
3. **Osmosis**: Perpindahan molekul pelarut (air / $H_2O$) melewati membran semipermeabel dari larutan bertekanan osmotik rendah (hipotonik / encer) menuju larutan bertekanan osmotik tinggi (hipertonik / pekat).

**B. Dampak Tonisitas Lingkungan Terhadap Sel:**
* **Larutan Hipotonik** (Konsentrasi pelarut luar > dalam sel):
  - *Sel Hewan*: Air masuk berlebihan $\\rightarrow$ Sel membengkak $\\rightarrow$ **Lisis / Pecah** (Sangat berbahaya).
  - *Sel Tumbuhan*: Air masuk $\\rightarrow$ Sel membengkak namun ditahan dinding sel $\\rightarrow$ **Turgid** (Kondisi ideal tumbuhan segar).
* **Larutan Isotonik** (Konsentrasi luar = dalam sel):
  - *Sel Hewan*: Keseimbangan air ideal $\\rightarrow$ Bentuk Normal / Bikonkaf.
  - *Sel Tumbuhan*: Air keluar dan masuk seimbang $\\rightarrow$ **Flaksid** (Lembek/Lemas).
* **Larutan Hipertonik** (Konsentrasi pelarut luar < dalam sel):
  - *Sel Hewan*: Air keluar dari dalam sel $\\rightarrow$ Sel menyusut dan berkerut $\\rightarrow$ **Krenasi**.
  - *Sel Tumbuhan*: Air keluar dari vakuola $\\rightarrow$ Membran sel terlepas dari dinding sel $\\rightarrow$ **Plasmolisis** (Tanaman layu permanen).

**C. Transpor Aktif (Membutuhkan ATP):**
Memindahkan molekul melawan gradien konsentrasi (dari konsentrasi rendah ke tinggi). Contoh: Pompa Natrium-Kalium ($Na^+/K^+$ ATP-ase), Endositosis, dan Eksositosis.
    `
  },
  {
    id: "bioenergetika",
    title: "4. Bioenergetika Sel (Respirasi & Fotosintesis)",
    content: `
Energi seluler disimpan dalam bentuk molekul **ATP** (Adenosina Trifosfat).

* **Respirasi Seluler (Mitokondria):**
  Mengubah glukosa ($C_6H_{12}O_6$) dan Oksigen ($O_2$) menjadi Karbondioksida ($CO_2$), Air ($H_2O$), dan ATP melalui 4 tahap:
  1. Glikolisis (Sitoplasma)
  2. Dekarboksilasi Oksidatif (Matriks Mitokondria)
  3. Siklus Krebs (Matriks Mitokondria)
  4. Transpor Elektron (Membran Dalam / Krista Mitokondria) - Menghasilkan terbanyak ATP ($\approx 32-34$ ATP per glukosa).

* **Fotosintesis (Kloroplas):**
  Mengubah Karbondioksida ($CO_2$) dan Air ($H_2O$) dibantu energi foton menjadi Glukosa dan Oksigen ($O_2$) melalui Reaksi Terang (Tilakoid) dan Reaksi Gelap / Siklus Calvin (Stroma).
    `
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Apa yang akan terjadi pada sel darah merah (eritrosit) jika dimasukkan ke dalam larutan NaCl 5% (hipertonik)?",
    options: [
      "Sel akan menyerap air dan mengalami lisis/pecah",
      "Sel tidak mengalami perubahan bentuk apapun",
      "Air keluar dari sel menyebabkan sel mengkerut (krenasi)",
      "Sel tumbuhan mengalami plasmolisis"
    ],
    correctAnswer: 2,
    explanation: "Pada larutan hipertonik (konsentrasi NaCl luar lebih tinggi dari cairan sitoplasma), air bergerak keluar dari sel darah merah melalui osmosis, menyebabkan sel menyusut dan berkerut yang disebut Krenasi."
  },
  {
    id: 2,
    question: "Mengapa sel tumbuhan tidak mengalami lisis saat berada di lingkungan akuades murni (hipotonik)?",
    options: [
      "Karena sel tumbuhan tidak memiliki membran sel",
      "Karena adanya Dinding Sel kaku yang memberikan tekanan balik (tekanan turgor)",
      "Karena vakuola memompa air keluar sel secara aktif",
      "Karena mitokondria menghambat pembengkakan sel"
    ],
    correctAnswer: 1,
    explanation: "Dinding sel yang kaku tersusun atas selulosa memberikan perlindungan struktural dan tekanan turgor, mencegah membran sel pecah meskipun air masuk dalam jumlah banyak."
  },
  {
    id: 3,
    question: "Organel yang berperan penting dalam pencernaan intraseluler dan autofagi karena kaya akan enzim hidrolitik adalah...",
    options: [
      "Badan Golgi",
      "Lisosom",
      "Ribosom",
      "Retikulum Endoplasma Halus"
    ],
    correctAnswer: 1,
    explanation: "Lisosom mengandung enzim hidrolitik asam yang berfungsi merusak makromolekul, patogen, atau organel sel yang sudah rusak (autofagi)."
  },
  {
    id: 4,
    question: "Manakah pasangan organel dan fungsinya yang BENAR di bawah ini?",
    options: [
      "Mitokondria - Tempat berlangsungnya fotosintesis",
      "Ribosom - Tempat sintesis protein",
      "Kloroplas - Penghasil ATP utama pada sel hewan",
      "Badan Golgi - Mengandung instruksi genetik DNA"
    ],
    correctAnswer: 1,
    explanation: "Ribosom berfungsi menerjemahkan kode genetik mRNA untuk merangkai asam amino menjadi protein."
  },
  {
    id: 5,
    question: "Peristiwa terlepasnya membran sel dari dinding sel pada tumbuhan akibat kehilangan air di lingkungan hipertonik dinamakan...",
    options: [
      "Krenasi",
      "Lisis",
      "Plasmolisis",
      "Turgor"
    ],
    correctAnswer: 2,
    explanation: "Plasmolisis terjadi ketika air keluar dari vakuola sel tumbuhan ke lingkungan hipertonik, menyebabkan sitoplasma menyusut dan membran sel terlepas dari dinding sel."
  }
];

export const REFERENCES = [
  {
    title: "Campbell Biology (12th Edition)",
    author: "Campbell, N. A., Urry, L. A., Cain, M. L., Wasserman, S. A., Minorsky, P. V., & Reece, J. B.",
    year: "2020",
    publisher: "Pearson Education Inc.",
    relevance: "Acuan utama konsep Biologi Sel, struktur organel, dan transpor membran skala internasional."
  },
  {
    title: "Biologi untuk SMA/MA Kelas XI (Kurikulum Merdeka)",
    author: "Bambang S., Endang S., & Tim Penulis Kemendikbudristek",
    year: "2022",
    publisher: "Pusat Perbukuan Badan Standar, Kurikulum, dan Asesmen Pendidikan Kemendikbudristek",
    relevance: "Standar Capaian Pembelajaran dan Alur Tujuan Pembelajaran Biologi SMA di Indonesia."
  },
  {
    title: "Molecular Cell Biology (9th Edition)",
    author: "Lodish, H., Berk, A., Kaiser, C. A., Krieger, M., Bretscher, A., Ploegh, H., & Martin, K. C.",
    year: "2021",
    publisher: "W. H. Freeman and Company",
    relevance: "Referensi mendalam bioenergetika seluler, transpor aktif ion, dan fungsi lisosom/mitokondria."
  },
  {
    title: "Essential Cell Biology (6th Edition)",
    author: "Alberts, B., Hopkin, K., Johnson, A., Morgan, D., Raff, M., Roberts, K., & Walter, P.",
    year: "2022",
    publisher: "W. W. Norton & Company",
    relevance: "Panduan visual interaktif dinamika sitoskeleton, osmosis, dan komunikasi antar sel."
  }
];
