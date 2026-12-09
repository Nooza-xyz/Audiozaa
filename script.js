/**
 * Audiozaa — Multi-Page Routing & Ensiklopedia Audio Global
 * Navigasi halaman per kategori, video panduan, dan pencarian global.
 */

// -------------------------------------------------------------
// 1. BASIS DATA ENSIKLOPEDIA AUDIO LENGKAP (TANPA MERK)
// -------------------------------------------------------------
const audioKnowledgeBase = [
  // --- KATEGORI 01: AUDIO OUTPUT DEVICE ---
  {
    id: "in-ear",
    section: "output-device",
    badge: "In-Ear",
    title: "In Ear (In-Ear Monitor)",
    subtitle: "Canal-Sealed Transducer",
    image: "image/in-ear.jpeg",
    summary: "Earphone dengan nozzle yang masuk ke dalam saluran telinga menggunakan bantalan eartips untuk menghasilkan isolasi kedap udara.",
    specLabel1: "MEKANISME AKUSTIK",
    specVal1: "Penyegelan kedap udara (seal) mengunci tekanan akustik langsung ke gendang telinga.",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Sub-bass dalam & solid, resolusi detail mikro tinggi, imaging instrumen sangat terfokus.",
    specLabel3: "ISOLASI KEBISINGAN",
    specVal3: "Meredam kebisingan luar 20-30 dB secara pasif tanpa baterai.",
    specLabel4: "KEUNGGULAN UTAMA",
    specVal4: "Monitoring panggung presisi, mixing portabel, dan efisiensi daya tinggi.",
    insight: "Kualitas bass IEM 90% ditentukan oleh kerapatan siling eartips. Jika bocor sedikit saja, resonansi sub-bass langsung menghilang."
  },
  {
    id: "semi-in-ear",
    section: "output-device",
    badge: "Semi In-Ear",
    title: "Semi In-Ear",
    subtitle: "Shallow Fit Transducer",
    image: "image/semi-in-ear.jpeg",
    summary: "Desain yang bersandar pada pintu masuk rongga telinga tanpa menusuk ke dalam saluran telinga dan tanpa eartips karet.",
    specLabel1: "MEKANISME AKUSTIK",
    specVal1: "Akustik semi-terbuka tanpa penyumbatan total liang telinga.",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Vokal santai dan alami, staging lepas, namun mengalami roll-off pada sub-bass terendah.",
    specLabel3: "KENYAMANAN",
    specVal3: "Bebas dari efek tekanan udara (pressure build-up) yang membuat telinga pengap.",
    specLabel4: "KEUNGGULAN UTAMA",
    specVal4: "Penggunaan harian yang nyaman untuk panggilan suara dan podcast durasi panjang.",
    insight: "Opsi terbaik bagi mereka yang sering mengalami iritasi atau rasa ngilu akibat pemakaian eartips silikon biasa."
  },
  {
    id: "open-ear",
    section: "output-device",
    badge: "Open-Ear",
    title: "Open Ear (Air / Bone Conduction)",
    subtitle: "Non-Intrusive Audio",
    image: "image/open-ear.jpeg",
    summary: "Perangkat yang sama sekali tidak menutupi lubang telinga, menghantarkan suara via transduser konduksi udara atau getaran tulang pipi.",
    specLabel1: "MEKANISME TRANSMISI",
    specVal1: "Getaran tulang temporal (Bone) atau micro-driver terarah ke liang telinga (Air).",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Mid vokal jernih, nada tinggi aman, bass tipis karena tidak adanya ruang kedap.",
    specLabel3: "SITUATIONAL AWARENESS",
    specVal3: "Suara lingkungan luar terdengar 100% alami tanpa distorsi.",
    specLabel4: "KEUNGGULAN UTAMA",
    specVal4: "Keselamatan saat olahraga luar ruangan (lari maraton, bersepeda jalan raya).",
    insight: "Dirancang untuk kewaspadaan lingkungan; bukan ditujukan untuk sesi mendengarkan bass yang menggelegar."
  },
  {
    id: "flathead-earbuds",
    section: "output-device",
    badge: "Flathead",
    title: "Earbud / Flathead",
    subtitle: "Traditional Open Earbud",
    image: "image/flathead.jpeg",
    summary: "Earphone berbentuk piringan bundar klasik berdiameter besar yang disandarkan pada lekukan konka telinga luar.",
    specLabel1: "DIAMETER MEMBRAN",
    specVal1: "Driver dinamis besar berukuran 14mm hingga 16mm.",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Panggung suara (soundstage) luar biasa luas, vokal lepas, nada terbuka (*airy*).",
    specLabel3: "AKSESORIS PENDUKUNG",
    specVal3: "Wajib menggunakan busa spons (full foam atau donut foam) untuk menahan resonansi bass.",
    specLabel4: "KEUNGGULAN UTAMA",
    specVal4: "Mendengarkan konser musik langsung (live tracks), vokal akustik, dan instrumental jazz.",
    insight: "Gunakan 'donut foam' (busa berlubang tengah) untuk menambah hentakan bass tanpa menutupi kejernihan nada tingginya."
  },
  {
    id: "tws",
    section: "output-device",
    badge: "TWS",
    title: "True Wireless Stereo (TWS)",
    subtitle: "All-in-One Cable-Free",
    image: "image/tws.jpeg",
    summary: "Earphone mandiri tanpa kabel penghubung sama sekali, memadukan receiver Bluetooth, baterai, DAC, DSP, dan amplifier dalam satu rumah.",
    specLabel1: "TRANSMISI DIGITAL",
    specVal1: "Koneksi gelombang mikro radio Bluetooth (SBC, AAC, aptX Adaptive, LDAC).",
    specLabel2: "FITUR ELEKTRONIK",
    specVal2: "Active Noise Cancellation (ANC), Transparency mode, dan tuning respon DSP terintegrasi.",
    specLabel3: "PORTABILITAS",
    specVal3: "Sangat ringkas dengan kotak pengisi daya nirkabel (*charging case*).",
    specLabel4: "KEUNGGULAN UTAMA",
    specVal4: "Fleksibilitas gerak harian bebas kabel kusut.",
    insight: "Karakter suara TWS sangat ditentukan oleh tuning chip DSP internalnya yang mampu mengoreksi kelemahan fisik driver."
  },
  {
    id: "headphone",
    section: "output-device",
    badge: "Headphone",
    title: "Headphone (Over-Ear & On-Ear)",
    subtitle: "Circumaural Acoustic Chamber",
    image: "image/headphone.jpeg",
    summary: "Transduser bando kepala berkubah besar yang menyelimuti daun telinga dan memanfaatkan pantulan akustik alami daun telinga.",
    specLabel1: "TIPE CANGKANG",
    specVal1: "Open-Back (akustik terbuka transparan) vs Closed-Back (kedap isolatif).",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Sensasi ruang panggung konser megah dengan kedalaman dimensi dan bass bertekstur fisik.",
    specLabel3: "UKURAN TRANSDUSER",
    specVal3: "Membran 40mm hingga 50mm (Dynamic, Planar Magnetic, Electrostatic).",
    specLabel4: "KEUNGGULAN UTAMA",
    specVal4: "Standar mastering studio rekaman profesional dan home audio resolusi tinggi.",
    insight: "Headphone Open-Back menyajikan separasi paling realistis karena gelombang belakang membran dibiarkan lepas tanpa pantulan balik bodi."
  },
  {
    id: "speaker-output",
    section: "output-device",
    badge: "Speaker",
    title: "Speaker (Active & Passive Monitor)",
    subtitle: "Free-Field Room Transducer",
    image: "image/speaker.jpeg",
    summary: "Transduser suara medan bebas yang menggetarkan volume udara ruangan, menghasilkan sensasi benturan fisik suara di dada.",
    specLabel1: "SISTEM PEMBAGIAN",
    specVal1: "Multi-driver: Tweeter (treble), Midrange (vokal), Woofer/Subwoofer (bass).",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Crosstalk akustik alami (telinga kiri mendengar speaker kanan secara natural seperti di dunia nyata).",
    specLabel3: "TIPE DAYA",
    specVal3: "Active (termasuk modul amplifier di bodi) dan Passive (memerlukan power amp luar).",
    specLabel4: "KEUNGGULAN UTAMA",
    specVal4: "Reproduksi panggung suara skala penuh di ruangan dengar bersama.",
    insight: "Sekitar 50% kualitas suara speaker sangat dipengaruhi oleh tata akustik dan peredaman dinding ruangan Anda (*room treatment*)."
  },

  // --- KATEGORI 02-A: KABEL AUDIO (MATERIAL) ---
  {
    id: "cable-standard-copper",
    section: "cable-material",
    badge: "Copper",
    title: "Standard Copper (Tembaga Standar)",
    subtitle: "Electrolytic Tough Pitch (ETP)",
    image: "image/cable-standard-copper.svg",
    summary: "Kawat tembaga konvensional hasil pemurnian standar industri kabel konsumen umum.",
    specLabel1: "TINGKAT KEMURNIAN",
    specVal1: "Sekitar 99.9% tembaga dengan sedikit kandungan molekul oksigen internal.",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Tonal suara netral, respon bass alami, namun batas kejernihan treble tergolong standar.",
    specLabel3: "KETAHANAN",
    specVal3: "Cukup tahan lipatan, namun lebih mudah mengalami korosi/oksidasi hijau seiring usia.",
    specLabel4: "KEGUNAAN UMUM",
    specVal4: "Kabel bawaan perangkat elektronik konsumen non-audiophile.",
    insight: "Menjadi patokan dasar performa sebelum Anda melangkah ke kabel berstandar audio murni."
  },
  {
    id: "cable-ofc",
    section: "cable-material",
    badge: "OFC",
    title: "Oxygen-Free Copper (OFC)",
    subtitle: "High-Purity Anaerobic Copper",
    image: "image/cable-ofc.svg",
    summary: "Tembaga berkualitas audio tinggi yang diproses dalam ruang hampa udara untuk menghilangkan partikel oksigen dan meminimalkan batas antar-kristal.",
    specLabel1: "TINGKAT KEMURNIAN",
    specVal1: "99.99% (4N) hingga 99.9999% (6N / OCC Single Crystal).",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Karakter suara hangat (*warm*), bass lebih padat berbobot, dan vokal tebal natural.",
    specLabel3: "RESISTANSI",
    specVal3: "Hambatan listrik sangat rendah, transmisi sinyal stabil bebas distorsi fase.",
    specLabel4: "COCOK UNTUK",
    specVal4: "IEM yang suaranya cenderung cempreng/tajam agar terdengar lebih rileks dan berbobot.",
    insight: "Pilihan paling aman untuk menyeimbangkan IEM yang memiliki nada tinggi tajam agar lebih bersahabat di telinga."
  },
  {
    id: "cable-spc",
    section: "cable-material",
    badge: "SPC",
    title: "Silver-Plated Copper (SPC)",
    subtitle: "Silver-Coated OFC Core",
    image: "image/cable-spc.svg",
    summary: "Kawat inti tembaga OFC yang disepuh lapisan perak murni pada permukaan luarnya, memanfaatkan sifat konduktivitas tinggi perak pada kulit luar kawat.",
    specLabel1: "STRUKTUR KONDUKTOR",
    specVal1: "Inti Tembaga Murni + Lapisan Luar Perak Murni (Silver electro-plating).",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Menambah kejernihan (*clarity*), artikulasi vokal lebih tegas, treble terdengar lebih gemerlap (*sparkle*).",
    specLabel3: "KONTROL BASS",
    specVal3: "Bass menjadi lebih rapat, lincah, dan terkontrol tanpa dengungan berlebih.",
    specLabel4: "COCOK UNTUK",
    specVal4: "IEM yang karakternya terlalu mendam atau gelap (*dark*) agar terdengar lebih terang.",
    insight: "Kabel paling seimbang dan serbaguna bagi mereka yang menginginkan hentakan bass tembaga sekaligus kejernihan perak."
  },
  {
    id: "cable-pure-silver",
    section: "cable-material",
    badge: "Pure Silver",
    title: "Pure Silver (Perak Murni)",
    subtitle: "Maximum Electrical Conductivity",
    image: "image/cable-pure-silver.svg",
    summary: "Kawat audio kelas atas yang dibuat dari logam perak murni 100%, memiliki konduktivitas listrik tertinggi di antara semua logam alamiah.",
    specLabel1: "LOGAM KONDUKSI",
    specVal1: "100% Solid Pure Silver (Ag 4N/5N).",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Kecepatan respon transien luar biasa cepat, staging melebar maksimal, mikro-detail terdengar sangat jelas.",
    specLabel3: "RESPON BASS",
    specVal3: "Bass sangat kencang, padat, dan gesit, namun kuantitas kehangatan mid-bass berkurang.",
    specLabel4: "COCOK UNTUK",
    specVal4: "Sistem audio kelas resolusi tinggi yang membutuhkan transparansi dan detail mutlak.",
    insight: "Bukan membuat suara 'pedas', perak murni berkualitas tinggi justru menyajikan nada tinggi yang sangat halus tanpa distorsi kasar."
  },

  // --- KATEGORI 02-B: KONEKTOR AUDIO (JACK) ---
  {
    id: "jack-25",
    section: "cable-connectors",
    badge: "Jack 2.5",
    title: "Jack 2.5mm Balanced (TRRS)",
    subtitle: "Compact Balanced Standard",
    image: "image/jack-2-5mm.jpeg",
    summary: "Colokan mini seimbang 4-segmen (TRRS) yang memisahkan jalur ground sinyal kanal kiri dan kanan.",
    specLabel1: "KONFIGURASI PIN",
    specVal1: "TRRS (L+, R+, L-, R- terisolasi mandiri).",
    specLabel2: "EFEK SUARA",
    specVal2: "Memperlebar separasi stereo, melipatgandakan daya output voltase, dan meminimalisir crosstalk.",
    specLabel3: "KETAHANAN FISIK",
    specVal3: "Batang jack tipis, membutuhkan kehati-hatian agar tidak bengkok di saku.",
    specLabel4: "STATUS GENERASI",
    specVal4: "Banyak digunakan pada pemutar DAP generasi awal sebelum populernya jack 4.4mm.",
    insight: "Jangan dicolokkan ke port audio biasa menggunakan adaptor non-balanced karena dapat merusak sirkuit amplifier."
  },
  {
    id: "jack-35",
    section: "cable-connectors",
    badge: "Jack 3.5",
    title: "Jack 3.5mm Single-Ended (TRS / TRRS)",
    subtitle: "Universal Consumer Connector",
    image: "image/jack-3-5mm.jpeg",
    summary: "Standar konektor colokan paling universal di industri elektronik konsumen untuk ponsel, laptop, dan konsol.",
    specLabel1: "KONFIGURASI PIN",
    specVal1: "TRS (Kanal Kiri, Kanal Kanan, dan Ground return bersama).",
    specLabel2: "KOMPATIBILITAS",
    specVal2: "Dapat dicolokkan ke hampir seluruh pemutar musik di dunia tanpa adaptor tambahan.",
    specLabel3: "VARIAN MIKROFON",
    specVal3: "Tersedia tipe TRRS (3 cincin isolator) jika kabel menyertakan mikrofon pengendali.",
    specLabel4: "KEUNGGULAN UTAMA",
    specVal4: "Kemudahan pemakaian harian dan durabilitas mekanik yang handal.",
    insight: "Standar paling aman dan paling kompatibel di segala jenis gawai."
  },
  {
    id: "jack-44",
    section: "cable-connectors",
    badge: "Jack 4.4",
    title: "Jack 4.4mm Balanced (Pentaconn TRRRS)",
    subtitle: "Modern Hi-Fi Balanced Standard",
    image: "image/jack-4-4mm.jpg",
    summary: "Konektor balanced modern 5-pole buatan industri Jepang yang kokoh dan menjadi standar emas audiophile portabel saat ini.",
    specLabel1: "KONFIGURASI PIN",
    specVal1: "TRRRS (L+, L-, R+, R-, serta jalur Ground casing mandiri).",
    specLabel2: "EFEK SUARA",
    specVal2: "Daya keluaran tenaga maksimal, latar musik luar biasa senyap (*pitch-black background*), dinamika luas.",
    specLabel3: "KETAHANAN FISIK",
    specVal3: "Jauh lebih tebal dan kokoh dibanding 2.5mm, tidak mudah bengkok.",
    specLabel4: "KEGUNAAN WAJIB",
    specVal4: "Mengangkat performa IEM Planar dan headphone berkebutuhan daya besar.",
    insight: "Menjadi pilihan koneksi balanced terbaik untuk setup DAC dongle modern saat ini."
  },
  {
    id: "jack-635",
    section: "cable-connectors",
    badge: "Jack 6.35",
    title: "Jack 6.35mm / 6.5mm (1/4 Inch)",
    subtitle: "Professional Studio & Desktop Standard",
    image: "image/jack-6-35mm.jpeg",
    summary: "Konektor colokan besar berkekuatan mekanik tinggi untuk perangkat audio desktop, instrumen musik, dan studio rekaman.",
    specLabel1: "KONSTRUKSI MEKANIS",
    specVal1: "Batang logam tebal masif dengan cengkraman soket sangat kuat.",
    specLabel2: "PENGHANTAR ARUS",
    specVal2: "Luas penampang sentuh besar, sanggup mengalirkan daya watt besar dari amplifier desktop.",
    specLabel3: "KEANDALAN",
    specVal3: "Sangat awet untuk ribuan kali siklus cabut-pasang di meja studio tanpa aus.",
    specLabel4: "APLIKASI",
    specVal4: "Audio interface mixer, amplifier headphone desktop, keyboard dan gitar.",
    insight: "Banyak IEM menyertakan adaptor drat ulir 3.5mm ke 6.35mm agar siap dipasangkan ke perangkat studio."
  },

  // --- KATEGORI 03-A: EARTIPS (BORE) ---
  {
    id: "eartips-wide-bore",
    section: "eartips-bore",
    badge: "Wide Bore",
    title: "Eartips: Wide Bore (Lubang Lebar)",
    subtitle: "Treble & Soundstage Expander",
    image: "image/eartips-wide-bore.jpeg",
    summary: "Eartips dengan diameter lubang corong tengah yang lebar (berkisar antara 4.5mm hingga 5.5mm).",
    specLabel1: "DIAMETER CORONG",
    specVal1: "Lebar (> 4.5mm), nyaris tanpa halangan dari nozzle IEM.",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Panggung suara (soundstage) melebar, vokal lebih maju dan terbuka, nada tinggi lebih lepas berkilau.",
    specLabel3: "RESPON BASS",
    specVal3: "Mengurangi dengungan bass berlebih, membuat punch bass lebih gesit dan terkontrol.",
    specLabel4: "SOLUSI UNTUK",
    specVal4: "IEM yang suaranya terasa sempit, pengap di dalam kepala, atau bassnya terlalu menutupi vokal.",
    insight: "Gunakan eartips wide bore jika Anda merasa vokal IEM Anda terdengar mendam atau kurang lega."
  },
  {
    id: "eartips-balance-bore",
    section: "eartips-bore",
    badge: "Balance Bore",
    title: "Eartips: Balance Bore (Lubang Seimbang)",
    subtitle: "All-Rounder Natural Reference",
    image: "image/eartips-balance-bore.jpg",
    summary: "Eartips dengan ukuran diameter lubang proporsional (sekitar 3.8mm - 4.3mm) yang menjaga kemurnian tuning asli pabrikan.",
    specLabel1: "DIAMETER CORONG",
    specVal1: "Proporsional (3.8mm - 4.3mm).",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Tonal netral dan koheren; menjaga keseimbangan asli antara frekuensi rendah, tengah, dan tinggi.",
    specLabel3: "RESPON FREKUENSI",
    specVal3: "Tidak melebih-lebihkan bass dan tidak meredam ekstensi treble.",
    specLabel4: "SOLUSI UNTUK",
    specVal4: "Mendengarkan aneka genre musik secara seimbang sebagaimana master rekaman aslinya.",
    insight: "Pilihan terbaik sebagai standar tolok ukur saat Anda pertama kali menguji karakter suara sebuah IEM baru."
  },
  {
    id: "eartips-narrow-bore",
    section: "eartips-bore",
    badge: "Narrow Bore",
    title: "Eartips: Narrow Bore (Lubang Sempit)",
    subtitle: "Bass Booster & Treble Tamer",
    image: "image/eartips-narrow-bore.jpeg",
    summary: "Eartips dengan diameter lubang saluran yang sempit (< 3.5mm), mengarahkan gelombang akustik dalam saluran terfokus.",
    specLabel1: "DIAMETER CORONG",
    specVal1: "Sempit dan meruncing (< 3.5mm).",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Meningkatkan bobot benturan bass (slam), menebalkan nada vokal pria, serta meredam nada tajam (*anti-sibilance*).",
    specLabel3: "PENGHALUS TREBLE",
    specVal3: "Menjinakkan frekuensi 6kHz - 8kHz yang menusuk agar telinga tidak cepat lelah.",
    specLabel4: "SOLUSI UNTUK",
    specVal4: "IEM dengan tuning suara pedas/menusuk dan bagi pendengar pecinta dentuman bass tebal (*basshead*).",
    insight: "Trik termudah dan paling ampuh untuk mengatasi earphone yang suaranya tajam menusuk di telinga."
  },

  // --- KATEGORI 03-B: EARTIPS (BAHAN) ---
  {
    id: "eartips-foam",
    section: "eartips-material",
    badge: "Memory Foam",
    title: "Eartips: Memory Foam",
    subtitle: "Slow Rebound Polyurethane",
    image: "image/eartips-foam.jpeg",
    summary: "Busa spons memori yang dapat dipencet kempes lalu mengembang perlahan menyesuaikan kontur dinding telinga secara presisi.",
    specLabel1: "KEKEDAPAN ISOLASI",
    specVal1: "Isolasi kebisingan pasif paling tinggi di antara semua bahan.",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Sub-bass terdongkrak penuh dan bulat; treble teredam secara halus.",
    specLabel3: "KENYAMANAN",
    specVal3: "Tidak menimbulkan titik tekanan sakit karena busa menyesuaikan bentuk liang telinga.",
    specLabel4: "DURABILITAS",
    specVal4: "Usia pakai relatif pendek (perlu diganti setelah beberapa bulan pemakaian akibat keringat).",
    insight: "Pencet kempes busa sebelum dimasukkan ke dalam liang telinga, lalu tahan nozzle IEM 5 detik sampai busa mengembang menutupi celah udara."
  },
  {
    id: "eartips-silicone-standard",
    section: "eartips-material",
    badge: "Silikon Standar",
    title: "Eartips Silicone: Standard Grade",
    subtitle: "Durable Conventional Silicone",
    image: "image/eartips-silicone.jpeg",
    summary: "Karet silikon polimer konvensional yang paling umum digunakan sebagai eartips bawaan earphone.",
    specLabel1: "TEKSTUR & KEKUATAN",
    specVal1: "Struktur payung relatif kokoh dan tidak mudah terlipat saat ditekan.",
    specLabel2: "DURABILITAS",
    specVal2: "Sangat awet, tahan air dan minyak, dapat dicuci berulang kali menggunakan sabun cair.",
    specLabel3: "IMPRESI SUARA",
    specVal3: "Karakter suara netral tanpa pewarnaan frekuensi yang aneh.",
    specLabel4: "PERAWATAN",
    specVal4: "Paling mudah dibersihkan dari endapan kotoran telinga.",
    insight: "Bahan paling tangguh dan ekonomis untuk penggunaan kasar sehari-hari."
  },
  {
    id: "eartips-silicone-liquid",
    section: "eartips-material",
    badge: "Liquid Silicone",
    title: "Eartips Silicone: Liquid Silicone Rubber (LSR)",
    subtitle: "Ultra High Elasticity Rubber",
    image: "image/eartips-liquid.jpeg",
    summary: "Silikon cair hasil cetak presisi bermolekul rapat yang memiliki kelenturan superior dan tidak mudah berubah bentuk.",
    specLabel1: "ELASTISITAS TINGGI",
    specVal1: "Sangat kenyal dan langsung kembali ke wujud aslinya walau terlipat lama.",
    specLabel2: "STABILITAS KEKEDAPAN",
    specVal2: "Kerapatan seal tetap terjaga konsisten meski rahang Anda bergerak saat berbicara atau mengunyah.",
    specLabel3: "IMPRESI SUARA",
    specVal3: "Bass tetap solid dan panggung suara tidak bocor saat Anda beraktivitas aktif.",
    specLabel4: "KETAHANAN BAHAN",
    specVal4: "Tahan panas, tahan minyak kulit, dan tidak mudah menguning kusam.",
    insight: "Pilihan ideal apabila eartips standar Anda seringkali lepas kekedapannya saat Anda tersenyum atau berbicara."
  },
  {
    id: "eartips-silicone-medical",
    section: "eartips-material",
    badge: "Medical Grade",
    title: "Eartips Silicone: Medical Grade",
    subtitle: "Biocompatible Hypoallergenic Silicone",
    image: "image/eartips-medical.jpeg",
    summary: "Silikon berstandar medis bebas bahan beracun yang dirancang khusus untuk kulit sensitif yang rentan iritasi atau alergi.",
    specLabel1: "KEAMANAN KULIT",
    specVal1: "Hipoalergenik, bebas racun, dan mencegah timbulnya ruam gatal di liang telinga.",
    specLabel2: "SENTUHAN KULIT",
    specVal2: "Tekstur sangat halus, menyerupai sentuhan lapisan kulit alami.",
    specLabel3: "HIGIENITAS",
    specVal3: "Menghambat perkembangbiakan koloni kuman dan jamur pada dinding eartips.",
    specLabel4: "COCOK UNTUK",
    specVal4: "Sesi mendengarkan lama berjam-jam tanpa memicu rasa panas atau gatal di liang telinga.",
    insight: "Solusi utama bagi penikmat audio yang kerap merasakan telinga berair atau gatal setelah memakai earphone konvensional."
  },
  {
    id: "eartips-silicone-soft",
    section: "eartips-material",
    badge: "Soft / Flexible",
    title: "Eartips Silicone: Soft / Flexible",
    subtitle: "Ultra-Thin Flange Comfort",
    image: "image/eartips-soft.jpeg",
    summary: "Silikon berpayung ultra-tipis yang sangat lemas, dirancang untuk meminimalkan tekanan pada dinding saluran telinga.",
    specLabel1: "KETEBALAN FLANGE",
    specVal1: "Lapisan payung sangat tipis dan lentur menyesuaikan liang telinga sempit.",
    specLabel2: "KENYAMANAN",
    specVal2: "Bebas rasa pegal dan tidak terasa menusuk di telinga bagian dalam.",
    specLabel3: "PERHATIAN PEMASANGAN",
    specVal3: "Dapat terlipat (*collapsing*) jika nozzle IEM didorong terlalu keras.",
    specLabel4: "COCOK UNTUK",
    specVal4: "Pemilik lubang telinga kecil yang sering merasa ngilu memakai eartips standar.",
    insight: "Pilihlah ukuran satu tingkat lebih besar dari ukuran biasa agar payungnya yang lemas tetap mampu menutup lubang telinga secara kedap."
  },
  {
    id: "eartips-latex",
    section: "eartips-material",
    badge: "Lateks",
    title: "Eartips: Lateks Alami",
    subtitle: "Heat-Sensitive Natural Rubber",
    image: "image/eartips-latex.jpg",
    summary: "Eartips berbahan getah karet lateks alami yang bereaksi terhadap suhu tubuh pemakai untuk melunak dan merekat pas di dalam rongga telinga.",
    specLabel1: "REAKSI SUHU TUBUH",
    specVal1: "Melunak mengikuti temperatur tubuh setelah 5 menit pemakaian di telinga.",
    specLabel2: "DAYA REKAT",
    specVal2: "Koefisien gesek tinggi memberikan cengkraman yang sangat pas tanpa mudah copot.",
    specLabel3: "IMPRESI SUARA",
    specVal3: "Vokal terdengar sangat intim dan bening tanpa membuat telinga terasa pengap.",
    specLabel4: "PERINGATAN PENTING",
    specVal4: "Hindari jika Anda memiliki riwayat alergi getah lateks alami.",
    insight: "Memberikan sensasi pas yang unik karena eartips seolah 'menyesuaikan diri' dengan suhu alami liang telinga Anda."
  },
  {
    id: "eartips-hybrid",
    section: "eartips-material",
    badge: "Hybrid",
    title: "Eartips: Hybrid Structure",
    subtitle: "Dual-Density Silicone + Foam / Core",
    image: "image/eartips-hybrid.jpeg",
    summary: "Struktur kombinasi dua material berbeda: bagian batang corong dalam dibuat keras, sementara payung luarnya dilapisi silikon lembut atau busa empuk.",
    specLabel1: "INTI SALURAN (CORE)",
    specVal1: "Bahan keras menjaga lubang corong suara tetap bulat terbuka sempurna.",
    specLabel2: "PAYUNG LUAR (FLANGE)",
    specVal2: "Silikon lembut atau lapisan busa menutupi celah udara telinga dengan nyaman.",
    specLabel3: "IMPRESI SUARA",
    specVal3: "Transmisi gelombang akustik murni bebas distorsi dengan isolasi bass yang kedap.",
    specLabel4: "DAYA TAHAN",
    specVal4: "Cengkraman ke nozzle IEM sangat erat, tidak mudah tertinggal di dalam telinga.",
    insight: "Solusi hibrida terbaik yang memadukan keunggulan kelurusan transmisi suara dengan kenyamanan silikon empuk."
  },

  // --- KATEGORI 04: DEVICE LAINNYA ---
  {
    id: "device-dac",
    section: "other-devices",
    badge: "DAC",
    title: "Digital-to-Analog Converter (DAC)",
    subtitle: "Binary Decoding Core",
    image: "image/dac.jpeg",
    summary: "Komponen pemroses sinyal yang mengubah berkas biner digital (0 dan 1 pada file lagu) menjadi sinyal gelombang analog murni.",
    specLabel1: "KEMAMPUAN DEKODING",
    specVal1: "Format Hi-Res PCM 32-bit/768kHz, DSD murni, dan MQA.",
    specLabel2: "IMPRESI SUARA",
    specVal2: "Menghilangkan desis bising latar (*hissing*), mengangkat separasi instrumen musik.",
    specLabel3: "FAKTOR KUALITAS",
    specVal3: "Signal-to-Noise Ratio (SNR) tinggi dan distorsi harmonik (THD+N) sangat minim.",
    specLabel4: "BENTUK PERANGKAT",
    specVal4: "Dongle USB mini tipe-C, DAC meja desktop, kartu suara internal komputer.",
    insight: "DAC eksternal menghindarkan sinyal audio dari interferensi gelombang listrik kotor di dalam motherboard ponsel atau komputer."
  },
  {
    id: "device-amp",
    section: "other-devices",
    badge: "AMP",
    title: "Amplifier (AMP / Headphone AMP)",
    subtitle: "Current & Voltage Booster",
    image: "image/amp.jpeg",
    summary: "Rangkaian penguat daya elektrik yang meningkatkan arus dan voltase sinyal analog dari DAC agar sanggup menggerakkan membran driver earphone/headphone.",
    specLabel1: "OUTPUT DAYA",
    specVal1: "Menyalurkan daya miliwatt (mW) hingga watt (W) ke transduser berimpedansi tinggi.",
    specLabel2: "KONTROL MEMBRAN",
    specVal2: "Nilai Damping Factor tinggi memastikan gerakan bass tidak kedodoran atau mendengung.",
    specLabel3: "TOPOLOGI SIRKUIT",
    specVal3: "Solid State (transistor cepat & netral) atau Tabung Vakum (karakter hangat berbobot).",
    specLabel4: "KEGUNAAN WAJIB",
    specVal4: "Mengangkat headphone impedansi tinggi (250-600 Ohm) dan IEM Planar haus arus.",
    insight: "Volume yang kencang belum tentu terdengar prima jika amplifier kekurangan arus (current starve). AMP yang bertenaga memberi dinamika bass yang berdaya dorong nyata."
  },
  {
    id: "device-bt-receiver",
    section: "other-devices",
    badge: "BT Receiver",
    title: "Bluetooth Receiver / DAC-AMP Nirkabel",
    subtitle: "Wireless Hi-Fi Bridge",
    image: "image/bt-receiver.jpeg",
    summary: "Alat portabel berukuran saku dengan antena Bluetooth yang menerima transmisi musik nirkabel dari ponsel, lalu mengeluarkan suara via colokan kabel 3.5mm/4.4mm.",
    specLabel1: "DUKUNGAN CODEC",
    specVal1: "Mendukung transmisi bitrate tinggi: LDAC, aptX HD, dan LHDC.",
    specLabel2: "INTEGRASI SIRKUIT",
    specVal2: "Memadukan chip Bluetooth receiver, DAC chip independen, baterai, dan amplifier mandiri.",
    specLabel3: "FUNGSI UTAMA",
    specVal3: "Menjadikan IEM kabel favorit Anda dapat dinikmati secara nirkabel tanpa terhubung ke HP.",
    specLabel4: "FITUR TAMBAHAN",
    specVal4: "Dilengkapi mikrofon hands-free dan tombol volume independen.",
    insight: "Solusi terbaik bagi penikmat IEM kabel yang ponselnya tidak lagi memiliki lubang colokan 3.5mm bawaan."
  },
  {
    id: "device-dap",
    section: "other-devices",
    badge: "DAP",
    title: "Digital Audio Player (DAP)",
    subtitle: "Dedicated Audiophile Player",
    image: "image/dap.jpeg",
    summary: "Pemutar musik saku mandiri bersirkuit audio khusus bebas interferensi sinyal seluler smartphone.",
    specLabel1: "ARSITEKTUR SIRKUIT",
    specVal1: "Jalur audio terisolasi ground bersih dengan clock osilator ganda presisi femtodetik.",
    specLabel2: "SISTEM OPERASI",
    specVal2: "Sistem operasi murni (*Pure Audio*) atau sistem Android yang di-bypass sistem SRC-nya.",
    specLabel3: "KONEKTIVITAS",
    specVal3: "Menyediakan colokan lengkap: 3.5mm Unbalanced, 4.4mm Balanced, dan Line Out/Coaxial.",
    specLabel4: "KEUNGGULAN UTAMA",
    specVal4: "Mendengarkan file Hi-Res tanpa interupsi notifikasi pesan atau panasnya baterai ponsel.",
    insight: "DAP modern mampu melakukan bypass keterbatasan sistem audio Android sehingga file Hi-Res diputar pada sample rate aslinya secara bit-perfect."
  },
  {
    id: "device-microphone",
    section: "other-devices",
    badge: "Microphone",
    title: "Microphone (Dynamic & Condenser)",
    subtitle: "Acoustic-to-Electric Transducer",
    image: "image/microphone.jpeg",
    summary: "Transduser penangkap getaran gelombang suara fisik manusia di udara lalu menerjemahkannya kembali menjadi sinyal voltase listrik analog.",
    specLabel1: "TIPE KAPSUL UTAMA",
    specVal1: "Dynamic (kebal bising latar) vs Condenser (sangat sensitif menangkap detail halus).",
    specLabel2: "POLAR PATTERN",
    specVal2: "Cardioid (fokus arah depan), Omnidirectional (semua sudut arah), Bidirectional (depan-belakang).",
    specLabel3: "INTERFASI TRANSMISI",
    specVal3: "Konektor kabel XLR (membutuhkan daya Phantom 48V) atau plug USB portabel langsung ke PC.",
    specLabel4: "PENGGUNAAN UTAMA",
    specVal4: "Rekaman vokal studio, podcast, siaran streaming, dan instrumen musik akustik.",
    insight: "Untuk ruangan kamar tanpa peredam busa akustik, mikrofon jenis Dynamic Cardioid jauh lebih aman dari pantulan gema ruangan dibanding Condenser."
  }
];

// -------------------------------------------------------------
// 1B. HELPER ANIMASI: reveal saat scroll, bar tonal, buka/tutup modal
// -------------------------------------------------------------
const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const revealIO = ("IntersectionObserver" in window) ? new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); revealIO.unobserve(en.target); }
  });
}, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }) : null;

const REVEAL_SELECTOR = ".page-head, .block-head, .cards-grid > *, .video-grid > *, .guide-card";

// Siapkan ulang animasi muncul untuk satu halaman (dipanggil setiap halaman ditampilkan)
function revealIn(root) {
  if (!revealIO || !root) return;
  const counter = new Map();
  root.querySelectorAll(REVEAL_SELECTOR).forEach(el => {
    const idx = counter.get(el.parentElement) || 0;
    counter.set(el.parentElement, idx + 1);
    el.style.setProperty("--d", `${(idx % 4) * 0.07}s`);
    el.classList.remove("in");
    el.classList.add("rv");
    revealIO.observe(el);
  });
}

let scrollLocks = 0;
function lockScroll() { scrollLocks++; document.body.style.overflow = "hidden"; document.body.classList.add("modal-open"); }
function unlockScroll() { scrollLocks = Math.max(0, scrollLocks - 1); if (!scrollLocks) { document.body.style.overflow = ""; document.body.classList.remove("modal-open"); } }

function openModal(el) {
  if (!el || el.classList.contains("open")) return;
  el.classList.remove("closing");
  el.classList.add("open");
  lockScroll();
}
function closeModal(el) {
  if (!el || !el.classList.contains("open") || el.classList.contains("closing")) return;
  el.classList.add("closing");
  setTimeout(() => { el.classList.remove("open", "closing"); unlockScroll(); }, prefersReducedMotion ? 0 : 200);
}

// -------------------------------------------------------------
// 2. CLIENT-SIDE ROUTER (NAVIGASI MULTI-PAGE BEBAS RELOAD)
// -------------------------------------------------------------
const routes = {
  "/beranda": "page-beranda",
  "/output-device": "page-output-device",
  "/kabel-audio": "page-kabel-audio",
  "/konektor": "page-konektor",
  "/eartips": "page-eartips",
  "/device-lainnya": "page-device-lainnya",
  "/video": "page-video",
  "/search": "page-search-results"
};

function navigateTo(hash) {
  const cleanHash = hash.replace("#", "") || "/beranda";
  const path = cleanHash.split("?")[0];
  const pageId = routes[path] || "page-beranda";

  // Sembunyikan semua halaman
  document.querySelectorAll(".page-view").forEach(page => {
    page.classList.add("hidden");
  });

  // Jeda semua video saat pindah halaman
  document.querySelectorAll("video").forEach(v => v.pause());

  // Tampilkan halaman aktif
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.remove("hidden");
  }

  // Update Nav Link Active Class
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${path}`) {
      link.classList.add("active");
    }
  });

  // Kembali ke puncak langsung (tanpa gulir halus agar tidak "mengejar" halaman yang berganti)
  window.scrollTo({ top: 0, behavior: "instant" });

  // Mainkan ulang animasi halaman yang baru tampil
  revealIn(targetPage);
  if (pageId === "page-beranda") animateTonalBars();
}

// -------------------------------------------------------------
// 4. SISTEM PENCARIAN GLOBAL
// -------------------------------------------------------------
const globalSearchInput = document.getElementById("globalSearch");
const clearSearchBtn = document.getElementById("clearSearch");
const searchQueryLabel = document.getElementById("searchQueryLabel");
const gridSearchResults = document.getElementById("grid-search-results");

function executeGlobalSearch(query) {
  const q = query.trim().toLowerCase();
  if (!q) return;

  searchQueryLabel.textContent = query;

  const matches = audioKnowledgeBase.filter(item => {
    const textTarget = `${item.title} ${item.subtitle} ${item.summary} ${item.badge} ${item.specVal1} ${item.specVal2} ${item.specVal3} ${item.specVal4} ${item.insight}`.toLowerCase();
    return textTarget.includes(q);
  });

  if (matches.length === 0) {
    gridSearchResults.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 4rem 1rem; color: var(--muted); text-align: center;">
        <p style="font-size: 1.2rem; font-weight: 600; margin-bottom: 0.5rem; color: var(--text);">Tidak ditemukan topik yang sesuai</p>
        <p style="font-size: 0.9rem;">Coba gunakan istilah lain seperti "planar", "kabel", "jack 4.4", atau "foam".</p>
      </div>
    `;
  } else {
    gridSearchResults.innerHTML = matches.map(createCardHtml).join("");
  }

  // Arahkan otomatis ke halaman pencarian
  if (window.location.hash !== "#/search") {
    window.location.hash = "#/search";
  }
}

// -------------------------------------------------------------
// 5. RENDER KARTU & HALAMAN KATALOG
// -------------------------------------------------------------
function createCardHtml(item) {
  // Kartu perangkat: gambar dari folder image/, badge, judul, ringkasan
  return `
    <article class="gear-card" onclick="openDeviceModal('${item.id}')">
      <div class="card-photo">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <span class="card-badge">${item.badge}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${item.title}</h3>
        <p class="card-desc">${item.summary}</p>
        <div class="card-more">Pelajari →</div>
      </div>
    </article>
  `;
}

// -------------------------------------------------------------
// 5B. VIDEO PANDUAN (3 video mp4 di folder video/)
// -------------------------------------------------------------
const guideVideos = [
  { no: "01", title: "Cara Merawat In-Ear Monitor", desc: "Membersihkan nozzle, shell, dan kabel IEM agar awet.", src: "video/merawat_iem.mp4", poster: "image/poster-merawat_iem.jpg" },
  { no: "02", title: "Cara Memasang Eartips", desc: "Langkah memasang eartips agar rapat dan nyaman.", src: "video/memasang_eartips.mp4", poster: "image/poster-memasang_eartips.jpg" },
  { no: "03", title: "Cara Merawat TWS", desc: "Merawat earbuds dan charging case TWS.", src: "video/merawat_tws.mp4", poster: "image/poster-merawat_tws.jpg" }
];

function createVideoHtml(v) {
  // Satu kartu video: pemutar + judul + deskripsi
  return `
    <article class="video-card">
      <div class="video-frame">
        <video controls preload="none" playsinline poster="${v.poster}" src="${v.src}"></video>
      </div>
      <span class="video-no">VIDEO ${v.no}</span>
      <h3>${v.title}</h3>
      <p>${v.desc}</p>
    </article>
  `;
}

function renderVideos() {
  // Dipakai di Beranda dan halaman Video Panduan
  ["grid-video-beranda", "grid-video-page"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = guideVideos.map(createVideoHtml).join("");
  });
}

function renderCategoryGrids() {
  const getHtml = (section) => audioKnowledgeBase.filter(i => i.section === section).map(createCardHtml).join("");

  // Grid Halaman Masing-Masing
  const gridOutputDevice = document.getElementById("grid-output-device");
  const gridCableMaterial = document.getElementById("grid-cable-material");
  const gridCableConnectors = document.getElementById("grid-cable-connectors");
  const gridEartipsBore = document.getElementById("grid-eartips-bore");
  const gridEartipsMaterial = document.getElementById("grid-eartips-material");
  const gridOtherDevices = document.getElementById("grid-other-devices");
  const gridBerandaFeatured = document.getElementById("grid-beranda-featured");

  if (gridOutputDevice) gridOutputDevice.innerHTML = getHtml("output-device");
  if (gridCableMaterial) gridCableMaterial.innerHTML = getHtml("cable-material");
  if (gridCableConnectors) gridCableConnectors.innerHTML = getHtml("cable-connectors");
  if (gridEartipsBore) gridEartipsBore.innerHTML = getHtml("eartips-bore");
  if (gridEartipsMaterial) gridEartipsMaterial.innerHTML = getHtml("eartips-material");
  if (gridOtherDevices) gridOtherDevices.innerHTML = getHtml("other-devices");

  // Cuplikan di Halaman Beranda (1 sampel per pilar)
  if (gridBerandaFeatured) {
    const samples = [
      audioKnowledgeBase.find(i => i.id === "in-ear"),
      audioKnowledgeBase.find(i => i.id === "cable-ofc"),
      audioKnowledgeBase.find(i => i.id === "jack-44"),
      audioKnowledgeBase.find(i => i.id === "eartips-wide-bore"),
      audioKnowledgeBase.find(i => i.id === "eartips-foam"),
      audioKnowledgeBase.find(i => i.id === "device-dac")
    ].filter(Boolean);
    gridBerandaFeatured.innerHTML = samples.map(createCardHtml).join("");
  }
}

// -------------------------------------------------------------
// 6. MODAL DETAIL PERANGKAT
// -------------------------------------------------------------
const modalBackdrop = document.getElementById("modalBackdrop");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalImage = document.getElementById("modalImage");
const modalCategoryBadge = document.getElementById("modalCategoryBadge");
const modalCategory = document.getElementById("modalCategory");
const modalSubtype = document.getElementById("modalSubtype");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalLabel1 = document.getElementById("modalLabel1");
const modalSpec1 = document.getElementById("modalSpec1");
const modalLabel2 = document.getElementById("modalLabel2");
const modalSpec2 = document.getElementById("modalSpec2");
const modalLabel3 = document.getElementById("modalLabel3");
const modalSpec3 = document.getElementById("modalSpec3");
const modalLabel4 = document.getElementById("modalLabel4");
const modalSpec4 = document.getElementById("modalSpec4");
const modalInsight = document.getElementById("modalInsight");
const modalAccentText = document.getElementById("modalAccentText");

function openDeviceModal(id) {
  const item = audioKnowledgeBase.find(d => d.id === id);
  if (!item) return;

  modalImage.src = item.image;
  modalImage.alt = item.title;
  modalCategoryBadge.textContent = item.badge.toUpperCase();
  modalCategory.textContent = item.section.replace("-", " ").toUpperCase();
  modalSubtype.textContent = item.subtitle;
  modalTitle.textContent = item.title;
  modalDesc.textContent = item.summary;

  modalLabel1.textContent = item.specLabel1;
  modalSpec1.textContent = item.specVal1;

  modalLabel2.textContent = item.specLabel2;
  modalSpec2.textContent = item.specVal2;

  modalLabel3.textContent = item.specLabel3;
  modalSpec3.textContent = item.specVal3;

  modalLabel4.textContent = item.specLabel4;
  modalSpec4.textContent = item.specVal4;

  modalInsight.textContent = item.insight;
  modalAccentText.textContent = `Audiozaa / ${item.badge}`;

  openModal(modalBackdrop);
}

function closeDeviceModal() {
  closeModal(modalBackdrop);
}

// -------------------------------------------------------------
// 7. SIMULATOR KARAKTER TONAL & ALUR SUARA (BERANDA)
// -------------------------------------------------------------
const chainExplanations = {
  source: "Format file tanpa kompresi (FLAC/WAV/DSD) menyimpan bit-depth dan spektrum dinamika yang utuh.",
  dac: "DAC mengubah deretan angka biner (0 & 1) menjadi kurva gelombang voltase analog kontinu yang halus.",
  amp: "Amplifier memperbesar arus dan tegangan sinyal agar sanggup menggerakkan membran driver yang berbobot.",
  cable: "Kabel dengan resistansi ultra-rendah menyalurkan sinyal murni tanpa distorsi fase maupun crosstalk.",
  transducer: "Driver (DD, Planar, BA) bergetar di ruang akustik eartips, menciptakan gelombang suara fisik ke telinga."
};

const tonalSignatures = {
  harman: {
    name: "Harman Target / Balanced Sound",
    desc: "Tonal yang seimbang mengacu pada kurva target ilmiah; sub-bass bertenaga tanpa menutupi kejernihan vokal dan instrumen.",
    cable: "Oxygen-Free Copper (OFC)",
    tips: "Balance Bore Silicone",
    bars: [68, 62, 58, 65, 55]
  },
  warm: {
    name: "Warm Musical / Mid-Centric",
    desc: "Dominan nada vokal tebal, mid-bass empuk, dan nada tinggi yang halus tanpa rasa menusuk untuk sesi dengar maraton santai.",
    cable: "High-Purity OCC Copper Wire",
    tips: "Narrow Bore Silicone / Foam",
    bars: [60, 80, 75, 45, 38]
  },
  vshape: {
    name: "Fun V-Shaped Signature",
    desc: "Menonjolkan dentuman bass bertenaga dan kilauan treble garing, sangat energik untuk genre pop modern, EDM, dan hip-hop.",
    cable: "Silver-Plated Copper (SPC)",
    tips: "Liquid Silicone / Standard Silicone",
    bars: [88, 82, 40, 80, 75]
  },
  bright: {
    name: "Bright Analytical / Treble Focus",
    desc: "Fokus pada penguraian detail mikro, kecepatan transien instrumen gesek/petik, dan soundstage yang sangat luas dan airy.",
    cable: "Pure Silver Cable (100% Ag)",
    tips: "Wide Bore Silicone",
    bars: [45, 48, 65, 88, 92]
  },
  basshead: {
    name: "Basshead / Low-End Impact Focus",
    desc: "Respon getaran sub-bass bergemuruh dan pukulan mid-bass yang masif untuk pendengar yang mendambakan sensasi gebukan fisik tebal.",
    cable: "Thick Multi-Core Copper Cable",
    tips: "Slow Rebound Memory Foam Tips",
    bars: [95, 90, 48, 42, 30]
  }
};

let currentSig = "harman";

// Naikkan bar dari 0 ke nilai aktif (dipakai saat Beranda ditampilkan)
function animateTonalBars() {
  const bars = document.querySelectorAll("#curveDisplay .freq-bar");
  const data = tonalSignatures[currentSig];
  if (!bars.length || !data) return;
  bars.forEach(b => { b.style.height = "0%"; });
  void document.getElementById("curveDisplay").offsetWidth;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    bars.forEach((b, i) => { b.style.height = `${data.bars[i]}%`; });
  }));
}

function setActiveChip(sigKey) {
  document.querySelectorAll(".tonal-chip").forEach(b => b.classList.toggle("active", b.dataset.sig === sigKey));
}

function updateTonalSignature(sigKey) {
  const data = tonalSignatures[sigKey];
  if (!data) return;
  currentSig = sigKey;

  const tonalName = document.getElementById("tonalName");
  const tonalDesc = document.getElementById("tonalDesc");
  const curveDisplay = document.getElementById("curveDisplay");

  [tonalName, tonalDesc].forEach(el => { if (el) { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); } });
  if (tonalName) tonalName.textContent = data.name;
  if (tonalDesc) tonalDesc.textContent = data.desc;

  if (curveDisplay) {
    const barElements = curveDisplay.querySelectorAll(".freq-bar");
    barElements.forEach((bar, idx) => {
      bar.style.height = `${data.bars[idx]}%`;
    });
  }
}

// -------------------------------------------------------------
// 8. EVENT LISTENERS & INISIALISASI
// -------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  renderCategoryGrids();
  renderVideos();
  updateTonalSignature("harman");

  // Inisialisasi Rute URL Awal
  navigateTo(window.location.hash || "#/beranda");

  // Pantau Perubahan URL Hash untuk Navigasi Halaman
  window.addEventListener("hashchange", () => {
    navigateTo(window.location.hash);
  });

  // Global Search Input
  globalSearchInput.addEventListener("input", (e) => {
    const val = e.target.value;
    clearSearchBtn.classList.toggle("hidden", val.trim().length === 0);
    if (val.trim().length > 0) {
      executeGlobalSearch(val);
    } else if (window.location.hash === "#/search") {
      window.location.hash = "#/beranda";
    }
  });

  clearSearchBtn.addEventListener("click", () => {
    globalSearchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    window.location.hash = "#/beranda";
    globalSearchInput.focus();
  });

  // Modal Pop-up Events
  modalCloseBtn.addEventListener("click", closeDeviceModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeDeviceModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const advB = document.getElementById("advBackdrop");
    if (advB && advB.classList.contains("open")) closeModal(advB);
    else if (modalBackdrop.classList.contains("open")) closeDeviceModal();
  });

  // Chain Nodes Explorer Event
  const chainNodesContainer = document.querySelector(".chain-nodes");
  const chainNodeExplain = document.getElementById("chainNodeExplain");
  if (chainNodesContainer) {
    chainNodesContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".node-btn");
      if (!btn) return;
      document.querySelectorAll(".node-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const nodeKey = btn.dataset.node;
      chainNodeExplain.textContent = chainExplanations[nodeKey] || "";
    });
  }

  // Tonal Signature Chips Event
  const tonalChipGroup = document.getElementById("tonalChipGroup");
  if (tonalChipGroup) {
    tonalChipGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".tonal-chip");
      if (!btn) return;
      setActiveChip(btn.dataset.sig);
      updateTonalSignature(btn.dataset.sig);
    });
  }
});

// -------------------------------------------------------------
// 9. ANIMASI UI: riak klik & muncul halus saat di-scroll
// -------------------------------------------------------------
document.addEventListener("pointerdown", (e) => {
  // Efek riak (ripple) pada tombol, chip, kartu
  const el = e.target.closest(".btn, .node-btn, .tonal-chip, .gear-card, .btn-adv, .adv-opt");
  if (!el) return;
  const r = el.getBoundingClientRect();
  const dot = document.createElement("span");
  dot.className = "ripple";
  const size = Math.max(r.width, r.height) * 1.4;
  dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
  el.appendChild(dot);
  setTimeout(() => dot.remove(), 650);
});

// -------------------------------------------------------------
// 10. SIMULATOR KARAKTER SUARA LANJUTAN (form -> rekomendasi)
// -------------------------------------------------------------
// Tiap pilihan memberi poin ke 5 karakter: harman (Balanced), warm, vshape, bright, basshead.
// w = bobot pertanyaan (bass paling berpengaruh).
const sigLabel = { harman: "Balanced", warm: "Warm", vshape: "V-Shaped", bright: "Bright", basshead: "Bass / Basshead" };

const advQuestions = [
  { id: "sub", label: "Sub-Bass", hint: "Getaran bass paling dalam", w: 1, options: [
    { v: "rumble",  t: "Dalam / Bergemuruh", s: { basshead: 3, vshape: 2 } },
    { v: "neutral", t: "Neutral",            s: { harman: 3, warm: 1 } },
    { v: "rolloff", t: "Tipis / Roll-off",   s: { bright: 2, warm: 1 } }
  ]},
  { id: "bass", label: "Bass", hint: "Karakter dentuman bass", w: 1.5, options: [
    { v: "punchy",  t: "Punchy",        s: { vshape: 2, basshead: 2, harman: 1 } },
    { v: "neutral", t: "Neutral",       s: { harman: 3 } },
    { v: "tight",   t: "Tight",         s: { harman: 2, bright: 2 } },
    { v: "boomy",   t: "Boomy / Muddy", s: { basshead: 3, warm: 2 } },
    { v: "warm",    t: "Warm",          s: { warm: 3, harman: 1 } }
  ]},
  { id: "vocal", label: "Vokal", hint: "Posisi vokal dalam musik", w: 1.2, options: [
    { v: "forward", t: "Maju / Forward",  s: { warm: 2, bright: 1, harman: 1 } },
    { v: "neutral", t: "Neutral",         s: { harman: 3 } },
    { v: "sweet",   t: "Sweet",           s: { warm: 3 } },
    { v: "recessed", t: "Mundur / Recessed", s: { vshape: 3, basshead: 2 } }
  ]},
  { id: "treble", label: "Treble", hint: "Karakter nada tinggi", w: 1.2, options: [
    { v: "airy",    t: "Airy",            s: { bright: 2, vshape: 2, harman: 1 } },
    { v: "neutral", t: "Neutral",         s: { harman: 3 } },
    { v: "bright",  t: "Bright",          s: { bright: 3, vshape: 1 } },
    { v: "smooth",  t: "Lembut / Smooth", s: { warm: 3, basshead: 1 } }
  ]},
  { id: "stage", label: "Soundstage", hint: "Rasa ruang suara", w: 1, options: [
    { v: "wide",   t: "Luas",   s: { bright: 2, vshape: 1, harman: 1 } },
    { v: "medium", t: "Sedang", s: { harman: 2, warm: 1 } },
    { v: "intimate", t: "Intim / Dekat", s: { warm: 2, basshead: 2 } }
  ]},
  { id: "detail", label: "Detail", hint: "Gaya penyajian detail", w: 1, options: [
    { v: "analytical", t: "Analitis / Tajam", s: { bright: 3, vshape: 1 } },
    { v: "balanced",   t: "Seimbang",         s: { harman: 3 } },
    { v: "relaxed",    t: "Halus / Rileks",   s: { warm: 3, basshead: 1 } }
  ]},
  { id: "genre", label: "Musik Favorit", hint: "Genre yang paling sering didengar", w: 1, wide: true, options: [
    { v: "edm",      t: "EDM / Hip-hop",           s: { basshead: 3, vshape: 2 } },
    { v: "pop",      t: "Pop / Rock",              s: { vshape: 2, harman: 1, basshead: 1 } },
    { v: "acoustic", t: "Akustik / Jazz / Vokal",  s: { warm: 2, harman: 2 } },
    { v: "classic",  t: "Klasik / Instrumental",   s: { bright: 2, harman: 2 } },
    { v: "all",      t: "Semua genre",             s: { harman: 3 } }
  ]}
];

function renderAdvForm() {
  const grid = document.getElementById("advGrid");
  if (!grid) return;
  grid.innerHTML = advQuestions.map(q => `
    <fieldset class="adv-group${q.wide ? " wide" : ""}" data-q="${q.id}" role="radiogroup" aria-labelledby="advT-${q.id}">
      <div class="adv-title" id="advT-${q.id}">${q.label}<small>${q.hint}</small></div>
      <div class="adv-options">
        ${q.options.map(o => `<label class="adv-opt"><input type="radio" name="${q.id}" value="${o.v}"><span>${o.t}</span></label>`).join("")}
      </div>
    </fieldset>`).join("");
}

function getAdvAnswers() {
  const ans = {};
  advQuestions.forEach(q => {
    const c = document.querySelector(`#advForm input[name="${q.id}"]:checked`);
    if (c) ans[q.id] = c.value;
  });
  return ans;
}

function updateAdvProgress() {
  const ans = getAdvAnswers();
  document.getElementById("advProgress").textContent = `${Object.keys(ans).length}/${advQuestions.length} terisi`;
  advQuestions.forEach(q => {
    const g = document.querySelector(`.adv-group[data-q="${q.id}"]`);
    if (!g) return;
    g.classList.toggle("done", !!ans[q.id]);
    if (ans[q.id]) g.classList.remove("missing");
  });
  if (Object.keys(ans).length === advQuestions.length) document.getElementById("advMsg").classList.add("hidden");
}

function computeAdvResult(ans) {
  const totals = { harman: 0, warm: 0, vshape: 0, bright: 0, basshead: 0 };
  advQuestions.forEach(q => {
    const opt = q.options.find(o => o.v === ans[q.id]);
    if (!opt) return;
    Object.entries(opt.s).forEach(([k, pts]) => { totals[k] += pts * q.w; });
  });
  const sum = Object.values(totals).reduce((a, b) => a + b, 0) || 1;
  const ranked = Object.entries(totals).sort((a, b) => b[1] - a[1]).map(([key, score]) => ({ key, score, pct: Math.round(score / sum * 100) }));
  return ranked;
}

function showAdvResult(ans) {
  const ranked = computeAdvResult(ans);
  const top = ranked[0];
  const second = ranked[1];
  const data = tonalSignatures[top.key];
  const close = second.score >= top.score * 0.85;

  const picks = advQuestions.map(q => {
    const o = q.options.find(x => x.v === ans[q.id]);
    return `<span>${q.label}: <b>${o.t}</b></span>`;
  }).join("");

  const rows = ranked.map((r, i) => `
    <div class="adv-row${i === 0 ? " top" : ""}">
      <span>${sigLabel[r.key]}</span>
      <span class="track"><span class="fill" data-w="${r.pct}"></span></span>
      <em>${r.pct}%</em>
    </div>`).join("");

  const bars = data.bars.map((h, i) => `<div class="freq-col"><span class="freq-bar" style="height:${h}%${i === 1 ? ";background:var(--red)" : ""}"></span><small>${["Sub", "Bass", "Mids", "High", "Air"][i]}</small></div>`).join("");

  const view = document.getElementById("advResultView");
  view.innerHTML = `
    <div class="adv-result">
      <span class="eyebrow">Karakter suara yang cocok</span>
      <h2>${sigLabel[top.key]}</h2>
      <p class="muted">${data.desc}</p>
      <div class="curve-display">${bars}</div>
      ${close ? `<p class="adv-note">Seleramu juga dekat dengan karakter <b>${sigLabel[second.key]}</b>. Coba dengarkan keduanya sebelum memutuskan.</p>` : ""}
      <dl class="rec-grid">
        <div><dt>Kabel</dt><dd>${data.cable}</dd></div>
        <div><dt>Eartips</dt><dd>${data.tips}</dd></div>
      </dl>
      <div class="adv-rank"><h4>Kecocokan semua karakter</h4>${rows}</div>
      <div class="adv-pick">${picks}</div>
      <div class="adv-actions">
        <button type="button" class="btn btn-solid" id="advApply">Lihat di Simulator</button>
        <button type="button" class="btn btn-line" id="advBack">Ubah Jawaban</button>
      </div>
    </div>`;

  document.getElementById("advFormView").classList.add("hidden");
  view.classList.remove("hidden");
  document.getElementById("advBackdrop").querySelector(".adv-box").scrollTop = 0;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    view.querySelectorAll(".adv-row .fill").forEach(f => { f.style.width = f.dataset.w + "%"; });
  }));

  document.getElementById("advApply").addEventListener("click", () => {
    setActiveChip(top.key);
    updateTonalSignature(top.key);
    animateTonalBars();
    closeModal(document.getElementById("advBackdrop"));
  });
  document.getElementById("advBack").addEventListener("click", showAdvForm);
}

function showAdvForm() {
  document.getElementById("advResultView").classList.add("hidden");
  document.getElementById("advFormView").classList.remove("hidden");
  document.getElementById("advBackdrop").querySelector(".adv-box").scrollTop = 0;
}

document.addEventListener("DOMContentLoaded", () => {
  const backdrop = document.getElementById("advBackdrop");
  const openBtn = document.getElementById("openAdvSim");
  const form = document.getElementById("advForm");
  if (!backdrop || !openBtn || !form) return;

  renderAdvForm();
  updateAdvProgress();

  openBtn.addEventListener("click", () => {
    showAdvForm();
    openModal(backdrop);
    document.getElementById("advClose").focus({ preventScroll: true });
  });
  document.getElementById("advClose").addEventListener("click", () => { closeModal(backdrop); openBtn.focus({ preventScroll: true }); });
  backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(backdrop); });

  form.addEventListener("change", updateAdvProgress);

  document.getElementById("advReset").addEventListener("click", () => {
    form.reset();
    updateAdvProgress();
    document.getElementById("advMsg").classList.add("hidden");
    document.querySelectorAll(".adv-group").forEach(g => g.classList.remove("missing"));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ans = getAdvAnswers();
    const missing = advQuestions.filter(q => !ans[q.id]);
    const msg = document.getElementById("advMsg");
    if (missing.length) {
      document.querySelectorAll(".adv-group").forEach(g => g.classList.remove("missing"));
      missing.forEach(q => {
        const g = document.querySelector(`.adv-group[data-q="${q.id}"]`);
        void g.offsetWidth;
        g.classList.add("missing");
      });
      msg.textContent = `Lengkapi dulu: ${missing.map(q => q.label).join(", ")}.`;
      msg.classList.remove("hidden");
      document.querySelector(`.adv-group[data-q="${missing[0].id}"]`).scrollIntoView({ block: "center", behavior: prefersReducedMotion ? "auto" : "smooth" });
      return;
    }
    msg.classList.add("hidden");
    showAdvResult(ans);
  });
});
