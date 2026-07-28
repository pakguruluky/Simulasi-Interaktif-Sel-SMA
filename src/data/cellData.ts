import { OrganelleInfo, QuizQuestion } from '../types';

export const LEARNING_OBJECTIVES = [
  {
    title: "1. Komponen Kimiawi & Sel Prokariotik vs Eukariotik",
    desc: "Menganalisis komponen makromolekul kimiawi penyusun sel (karbohidrat, protein, lipid, asam nukleat) serta membandingkan karakteristik struktural sel prokariotik dan eukariotik.",
    icon: "Dna"
  },
  {
    title: "2. Struktur & Fungsi Organel Sel",
    desc: "Mengidentifikasi, membandingkan, dan menganalisis organel serta fungsi spesifik pada sel hewan, sel tumbuhan, dan bakteri.",
    icon: "Box"
  },
  {
    title: "3. Transpor Membran (Pasif & Aktif)",
    desc: "Menganalisis mekanisme difusi sederhana, difusi terfasilitasi, osmosis, serta transpor aktif (pompa Na+/K+, endositosis, eksositosis) dan dampak tonisitas.",
    icon: "ArrowRightLeft"
  },
  {
    title: "4. Sintesis Protein (Transkripsi & Translasi)",
    desc: "Memahami mekanisme ekspresi genetik melalui pembentukan mRNA di nukleus (transkripsi) dan penerjemahan asam amino di ribosom (translasi).",
    icon: "Boxes"
  },
  {
    title: "5. Pembelahan Sel (Mitosis & Meiosis)",
    desc: "Menganalisis tahapan pembelahan sel somatis (Mitosis) dan pembelahan reduksi sel kelamin (Meiosis I & II, rekombinasi/crossing-over).",
    icon: "Activity"
  },
  {
    title: "6. LKPD Digital & Kerja Ilmiah",
    desc: "Melakukan simulasi eksperimen digital, mencatat variabel terikat/bebas, menyajikan data pengamatan, dan menyimpulkan laporan secara ilmiah.",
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
    description: "Memiliki membran ganda berkori (pori nukleus) dan nukleolus yang berfungsi menyintesis RNA ribosomal (rRNA). Ditemukan pada sel Eukariotik."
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
    name: "Ribosom (70S / 80S)",
    function: "Tempat translasi sintesis protein dengan menerjemahkan kode genetik mRNA.",
    presentInAnimal: true,
    presentInPlant: true,
    color: "#ec4899", // pink
    icon: "Boxes",
    description: "Organel non-membran. Prokariota memiliki ribosom 70S, sedangkan Eukariota memiliki ribosom 80S (melayang bebas atau menempel pada RE Kasar)."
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
    name: "Badan Golgi (Diktiosom)",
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
    name: "Vakuola Sentral",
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
    function: "Memberi bentuk kaku, dukungan mekanis, dan perlindungan osmotik pada sel tumbuhan dan bakteri.",
    presentInAnimal: false,
    presentInPlant: true,
    color: "#10b981", // emerald
    icon: "Box",
    description: "Tersusun atas serat selulosa/pektin (tumbuhan) atau peptidoglikan (bakteri prokariotik)."
  },
  {
    id: "membran_sel",
    name: "Membran Sel (Plasmalema)",
    function: "Mengatur lalu lintas zat masuk dan keluar sel (selektif permeabel).",
    presentInAnimal: true,
    presentInPlant: true,
    color: "#6366f1", // indigo
    icon: "Layers",
    description: "Struktur fosfolipid bilayer yang disisipi protein integral, protein perifer, glikolipid, dan kolesterol."
  }
];

export const BIOLOGY_MATERIALS = [
  {
    id: "komponen_dan_prokariot",
    title: "1. Komponen Kimiawi Sel & Sel Prokariotik vs Eukariotik",
    content: `
**A. Komponen Kimiawi Penyusun Sel:**
Sel tersusun atas komponen organik dan anorganik:
1. **Karbohidrat**: Sumber energi utama (Glukosa), cadangan energi (Glikogen, Pati), dan pembentuk struktur (Selulosa, Kitin).
2. **Protein**: Penyusun struktur sel (Sitoskeleton, Membran) dan katalisator reaksi metabolisme (Enzim).
3. **Lipid (Lemak)**: Pembuat membran sel (Fosfolipid bilayer), cadangan energi, dan hormon steroid.
4. **Asam Nukleat (DNA & RNA)**: Penyimpan dan penyampai informasi genetik serta pengarah sintesis protein.
5. **Air & Mineral (Senyawa Anorganik)**: Pelarut universal, pelaksana reaksi kimia, dan pemelihara keseimbangan pH & tekanan osmotik (Ion $Na^+$, $K^+$, $Ca^{2+}$, $Cl^-$).

**B. Perbandingan Sel Prokariotik vs Sel Eukariotik:**
- **Sel Prokariotik** (*Pro* = sebelum, *Karyon* = inti):
  * **Membran Inti**: Tidak memiliki membran inti (DNA berada di area bebas yang disebut **Nukleoid**).
  * **Organel Bermembran**: Tidak memiliki mitokondria, kloroplas, RE, atau Golgi.
  * **Ribosom**: Berukuran lebih kecil (**70S**).
  * **Dinding Sel**: Tersusun atas **Peptidoglikan** (pada Bakteri).
  * **DNA**: Berbentuk lingkaran sirkuler tunggal, sering disertai sirkel kecil tambahan (**Plasmid**).
  * **Contoh**: Bakteri (*Escherichia coli*) dan Archaea.

- **Sel Eukariotik** (*Eu* = sejati, *Karyon* = inti):
  * **Membran Inti**: Memiliki membran inti sejati (**Nukleus**) yang melindungi materi genetik.
  * **Organel Bermembran**: Memiliki kompleks organel lengkap (Mitokondria, Kloroplas, RE, Golgi, Lisosom, Vakuola).
  * **Ribosom**: Berukuran lebih besar (**80S**).
  * **Dinding Sel**: Ada pada Tumbuhan (**Selulosa**) dan Jamur (**Kitin**); Tidak ada pada Hewan.
  * **Contoh**: Sel Hewan, Tumbuhan, Jamur (Fungi), dan Protista.
    `
  },
  {
    id: "hewan_vs_tumbuhan",
    title: "2. Komparasi Organel Sel Hewan vs Sel Tumbuhan",
    content: `
Perbedaan utama antara sel hewan dan sel tumbuhan terletak pada organel pelindung luar dan mekanisme pengelolaan energi:

* **Dinding Sel & Bentuk**: Sel tumbuhan memiliki dinding selulosa yang kaku sehingga bentuknya tetap/konstan. Sel hewan hanya dibatasi membran sel yang fleksibel sehingga bentuknya dapat berubah-ubah.
* **Kloroplas**: Hanya dimiliki sel tumbuhan untuk mengolah energi cahaya matahari menjadi glukosa (Fotosintesis).
* **Vakuola**: Sel tumbuhan dewasa memiliki vakuola sentral berukuran sangat besar dikelilingi membran tonoplas yang menjaga tekanan turgor. Sel hewan memiliki vakuola sangat kecil/transien atau tidak ada.
* **Sentriol / Sentrosom**: Membantu pembentukan benang spindel saat pembelahan sel pada sel hewan; umumnya tidak ditemukan pada tumbuhan tingkat tinggi.
* **Lisosom**: Ditemukan aktif pada sel hewan untuk pencernaan intraseluler dan autofagi.
    `
  },
  {
    id: "transpor_membran",
    title: "3. Transpor Membran (Difusi, Osmosis, Transpor Aktif)",
    content: `
Membran sel bersifat *selektif permeabel* (semipermeabel). Transpor zat dikelompokkan menjadi dua kategori utama:

**A. Transpor Pasif (Tanpa Menggunakan ATP):**
1. **Difusi Sederhana**: Pergerakan molekul terlarut dari konsentrasi tinggi (hipertonik) ke rendah (hipotonik) secara langsung melewati lapisan fosfolipid (contoh: gas $O_2$ dan $CO_2$).
2. **Difusi Terfasilitasi**: Pergerakan molekul dibantu oleh protein saluran (*channel protein*) atau protein pembawa (*carrier protein*) tanpa energi (contoh: glukosa dan ion).
3. **Osmosis**: Pergerakan molekul pelarut (air / $H_2O$) melewati membran semipermeabel dari larutan bernilai konsentrasi terlarut rendah (hipotonik/encer) menuju larutan konsentrasi tinggi (hipertonik/pekat).

**B. Fenomena Tonisitas Lingkungan pada Sel:**
* **Larutan Hipotonik** (Konsentrasi pelarut luar > dalam sel):
  - *Sel Hewan*: Air masuk berlebihan $\\rightarrow$ Sel membengkak $\\rightarrow$ **Lisis / Pecah**.
  - *Sel Tumbuhan*: Air masuk $\\rightarrow$ Membran terdorong ke dinding sel $\\rightarrow$ **Turgid** (Segar & Kaku).
* **Larutan Isotonik** (Konsentrasi luar = dalam sel):
  - *Sel Hewan*: Keseimbangan air ideal $\\rightarrow$ Normal / Bikonkaf.
  - *Sel Tumbuhan*: Air keluar-masuk seimbang $\\rightarrow$ **Flaksid** (Lembek).
* **Larutan Hipertonik** (Konsentrasi pelarut luar < dalam sel):
  - *Sel Hewan*: Air keluar sel $\\rightarrow$ Sel menyusut dan berkerut $\\rightarrow$ **Krenasi**.
  - *Sel Tumbuhan*: Air keluar vakuola $\\rightarrow$ Membran terlepas dari dinding sel $\\rightarrow$ **Plasmolisis**.

**C. Transpor Aktif (Membutuhkan Energi ATP):**
Memindahkan molekul melawan gradien konsentrasi (dari konsentrasi rendah ke konsentrasi tinggi):
1. **Pompa Natrium-Kalium ($Na^+/K^+$ ATP-ase)**: Memompa $3\ Na^+$ keluar sel dan $2\ K^+$ masuk sel untuk menjaga potensial membran saraf dan otot.
2. **Endositosis**: Memasukkan molekul besar ke dalam sel melalui pelekukan membran (Pinositosis = cairan; Fagositosis = padatan).
3. **Eksositosis**: Mengeluarkan vesikel berisi hormon/enzim sekresi keluar dari sel.
    `
  },
  {
    id: "sintesis_protein",
    title: "4. Sintesis Protein (Transkripsi & Translasi)",
    content: `
Sintesis protein adalah proses penerjemahan informasi genetik pada DNA menjadi untaian asam amino polipeptida (protein). Terdiri dari 2 tahap utama:

**1. Transkripsi (Terjadi di Nukleus/Inti Sel):**
* Proses pencetakan mRNA (messenger RNA / RNA duta) dari salah satu pita DNA template (antisense) oleh enzim **RNA Polimerase**.
* **Aturan Pasangan Basa**: 
  - Adenin (A) pada DNA $\\rightarrow$ Urasil (U) pada mRNA
  - Timin (T) pada DNA $\\rightarrow$ Adenin (A) pada mRNA
  - Sitosin (C) pada DNA $\\leftrightarrow$ Guanin (G) pada mRNA
* Molekul mRNA hasil transkripsi keluar dari nukleus menuju sitoplasma melalui pori nukleus.

**2. Translasi (Terjadi di Ribosom / Sitoplasma):**
* Proses penerjemahan urutan **Kodon** (triplet basa pada mRNA) menjadi urutan asam amino oleh tRNA (RNA transfer) yang membawa **Anti-kodon**.
* **Tahapan Translasi**:
  1. *Inisiasi*: Ribosom menempel pada Kodon Start (**AUG** - Asam amino Metionin).
  2. *Elongasi*: tRNA membawa asam amino yang sesuai dengan kodon berikutnya, merangkainya dengan ikatan peptida.
  3. *Terminasi*: Ribosom mencapai Kodon Stop (**UAA, UAG, atau UGA**), rantai polipeptida lepas dan terlipat menjadi protein fungsional.
    `
  },
  {
    id: "pembelahan_sel",
    title: "5. Pembelahan Sel (Mitosis vs Meiosis)",
    content: `
Pembelahan sel bertujuan untuk pertumbuhan, regenerasi jaringan, dan pembentukan sel kelamin (gamet).

**A. Mitosis (Pembelahan Sel Tubuh / Somatis):**
- Menghasilkan **2 sel anakan** yang secara genetik **identik** dengan sel induk ($2n \rightarrow 2n$ Diploid).
- Berfungsi untuk pertumbuhan, perbaikan sel rusak, dan reproduksi aseksual.
- **Tahapan Mitosis**:
  1. **Profase**: Membran inti melebur, kromatin memadat menjadi kromosom, sentrosom membentuk benang spindel.
  2. **Metafase**: Kromosom berjejer sejajar di bidang ekuator / tengah sel.
  3. **Anafase**: Kromatid saudara berpisah dan ditarik oleh benang spindel menuju kutub berlawanan.
  4. **Telofase & Sitokinesis**: Membran inti terbentuk kembali, diikuti pembelahan sitoplasma (sitokinesis) menjadi 2 sel anakan.

**B. Meiosis (Pembelahan Sel Kelamin / Gametogenesis):**
- Menghasilkan **4 sel anakan** yang memiliki **setengah jumlah kromosom** sel induk ($2n \rightarrow n$ Haploid).
- Terdiri dari 2 tingkatan pembelahan (**Meiosis I & Meiosis II**).
- Pada Profase I terjadi **Crossing-Over (Pindah Silang)** antar kromatid non-saudara pada kiasma, menghasilkan variasi genetik keturunan.
- Menghasilkan sel sperma dan sel telur (ovum).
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
    question: "Manakah struktur yang membedakan sel Prokariotik (bakteri) dari sel Eukariotik?",
    options: [
      "Sel prokariotik memiliki mitokondria bermembran ganda",
      "Sel prokariotik tidak memiliki membran inti (materi genetik berada di nukleoid)",
      "Sel eukariotik memiliki ribosom 70S sedangkan prokariotik 80S",
      "Sel prokariotik memiliki membran sel dari fosfolipid bilayer sedangkan eukariotik tidak"
    ],
    correctAnswer: 1,
    explanation: "Ciri utama sel Prokariotik adalah tidak adanya membran inti (nukleus sejati), sehingga DNA sirkulernya berada langsung di area sitoplasma yang dinamakan nukleoid."
  },
  {
    id: 3,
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
    id: 4,
    question: "Pada tahap Transkripsi sintesis protein, jika urutan DNA antisense adalah 5'-TAC-GGC-TTA-3', maka urutan basa mRNA yang terbentuk adalah...",
    options: [
      "5'-ATG-CCG-AAT-3'",
      "5'-AUG-CCG-AAU-3'",
      "5'-UAC-GGC-UUA-3'",
      "5'-UTG-CCG-AAT-3'"
    ],
    correctAnswer: 1,
    explanation: "Transkripsi merubah T->A, A->U, C->G, G->C. Urutan DNA TAC-GGC-TTA ditranskripsikan menjadi mRNA AUG-CCG-AAU (di mana AUG merupakan kodon start)."
  },
  {
    id: 5,
    question: "Peristiwa penting pada Profase I Meiosis yang menyebabkan timbulnya variasi genetik pada keturunan adalah...",
    options: [
      "Replikasi DNA secara kuantitatif",
      "Pindah silang (Crossing Over) antar kromatid non-saudara",
      "Pemisahan kromatid saudara di bidang ekuator",
      "Pembentukan dinding sel sekunder"
    ],
    correctAnswer: 1,
    explanation: "Crossing over pada kiasma saat Profase I Meiosis memungkinkan pertukaran segmen genetik antar kromatid homologous, menghasilkan variasi kombinasi sifat unik pada gamet."
  },
  {
    id: 6,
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
    id: 7,
    question: "Mekanisme transpor aktif Pompa Natrium-Kalium (Na+/K+ ATPase) pada membran sel berfungsi untuk...",
    options: [
      "Memompa 3 ion Na+ keluar dan 2 ion K+ masuk sel menggunakan energi ATP",
      "Memompa air keluar sel secara osmotik pasif",
      "Memindahkan glukosa searah gradien konsentrasi tanpa energi",
      "Meleburkan vesikel eksositosis di badan Golgi"
    ],
    correctAnswer: 0,
    explanation: "Pompa Na+/K+ memompa 3 Na+ keluar dan 2 K+ masuk sel melawan gradien konsentrasi dengan menghidrolisis 1 molekul ATP, menjaga potensial membran sel saraf & otot."
  },
  {
    id: 8,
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
    relevance: "Acuan utama konsep Biologi Sel, struktur organel, transpor membran, sintesis protein, dan pembelahan mitosis/meiosis."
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
    relevance: "Referensi mendalam bioenergetika seluler, transpor aktif ion, transkripsi/translasi, dan mekanisme pembelahan meiosis."
  },
  {
    title: "Essential Cell Biology (6th Edition)",
    author: "Alberts, B., Hopkin, K., Johnson, A., Morgan, D., Raff, M., Roberts, K., & Walter, P.",
    year: "2022",
    publisher: "W. W. Norton & Company",
    relevance: "Panduan visual interaktif dinamika sitoskeleton, osmosis, mitosis, dan ekspresi genetik."
  }
];

