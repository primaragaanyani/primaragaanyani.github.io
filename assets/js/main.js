(function(){
"use strict";

/* ============================================================
   CFG — SATU-SATUNYA TEMPAT UBAH KONTAK & TANGGAL
   Ubah di sini, seluruh web + PDF ikut otomatis.
   ============================================================ */
var CFG={
  name:"Prima Raga Anyani",
  email:"primaragaanyani@gmail.com",
  wa:"0857 3868 3780",
  waIntl:"6285738683780",
  site:"primaragaanyani.github.io",
  siteUrl:"https://primaragaanyani.github.io/",
  loc:"Banyuwangi, Jawa Timur",
  locFull:"Banyuwangi · Jawa Timur · Indonesia",
  tagline:"Combining communication, technology and creativity to create meaningful digital content.",
  role:"Full-Stack Developer & Digital Solutions Specialist | Data Management | Digital Marketing | AI Video Production",
  years:"2026",
  dt:{
    nissan:"Jan 2026 – Sep 2026",
    gambiran:"2022–2024",
    gambiranShort:"2022–2024",
    xtend:"2022 – Sekarang",
    rogojampi:"2022",
    privat:"Des 2021 – Mei 2022",
    gondang:"Jun 2015 – Sep 2016",
    s1:"2018 – Agu 2022",
    d1:"2012 – 2013",
    smk:"Lulus 2012",
    bbgp:"27 Nov – 1 Des 2023",
    cert:"31 Jan 2024",
    esa:"2018 – 2019",
    panitia:"2022 – Sekarang",
    relawan:"2021 – Sekarang"
  }
};
/* ============================================================ */

var q=function(s,r){return (r||document).querySelector(s)},qa=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")};
var plain=function(s){return String(s).replace(/\*\*(.+?)\*\*/g,"$1").replace(/\*(.+?)\*/g,"$1")};
var md=function(s){return esc(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>")};
var wc=function(t){return plain(t).trim().split(/\s+/).filter(Boolean).length};
var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var T=function(s){return String(s).replace(/\{\{(\w+)\}\}/g,function(_,k){return CFG[k]!==undefined?CFG[k]:(CFG.dt[k]!==undefined?CFG.dt[k]:"")})};

var TXT={email:CFG.email,wa:CFG.wa,site:CFG.site,loc:CFG.loc,locFull:CFG.locFull};
var HREF={email:"mailto:"+CFG.email,wa:"https://wa.me/"+CFG.waIntl,site:CFG.siteUrl};
qa("[data-txt]").forEach(function(e){var v=TXT[e.getAttribute("data-txt")];if(v!==undefined)e.textContent=v});
qa("[data-href]").forEach(function(e){var v=HREF[e.getAttribute("data-href")];if(v)e.setAttribute("href",v)});

var D={
summary:"Profesional multidisipliner dengan latar pendidikan Teknologi Informasi dan Pendidikan Bahasa Inggris serta pengalaman dalam administrasi, tata kelola data, operasional, pengembangan sistem, pemasaran digital, dan produksi konten kreatif. Pada 2022–2024, menjalankan empat tanggung jawab secara paralel di SMP Negeri 2 Gambiran: administrasi tata usaha, pengelolaan Dapodik, koordinasi kurikulum, dan pengajaran. Pengalaman berikutnya mencakup dukungan administrasi dan operasional, serta pemasaran digital dan dukungan penjualan di sektor otomotif. Menggabungkan kemampuan analitis, komunikasi, koordinasi proyek, pengembangan aplikasi web, dan pemanfaatan AI secara terarah untuk menyelesaikan kebutuhan kerja yang konkret.",
about:[
"Prima Raga Anyani memiliki latar pendidikan <strong>Teknologi Informasi</strong> dan <strong>Pendidikan Bahasa Inggris</strong>, dengan pengalaman profesional yang mencakup administrasi perkantoran, pengelolaan data, operasional, pengembangan aplikasi, pemasaran digital, serta produksi konten multimedia. Pendekatan kerjanya mengutamakan pemahaman kebutuhan, ketelitian dalam pengolahan informasi, komunikasi yang jelas, dan dokumentasi yang dapat ditindaklanjuti.",
"Selama <strong>tiga tahun pada periode 2022–2024 di SMP Negeri 2 Gambiran ({{gambiranShort}})</strong>, menjalankan empat tanggung jawab yang saling berkaitan: Admin Tata Usaha, Admin Dapodik, Kaur Kurikulum, dan Guru. Pengalaman tersebut mencakup pengelolaan korespondensi dan arsip, validasi data pendidikan, koordinasi jadwal serta pelaporan akademik, dan pelaksanaan pembelajaran. Berikutnya, pengalaman berkembang ke dukungan administrasi dan operasional di Perum BULOG Kanwil Jawa Timur, serta <strong>digital marketing dan sales support otomotif</strong> di Indomobil / Nissan Banyuwangi.",
"Di luar pekerjaan organisasi, mengembangkan solusi digital melalui <strong>ChikaByte Digital</strong>, termasuk aplikasi web dan Android untuk sekolah maupun usaha kecil. Kompetensi lainnya meliputi analisis kebutuhan, koordinasi proyek, spreadsheet dan pelaporan, copywriting, produksi video pendek, pemanfaatan AI multimodal, serta komunikasi dan presentasi. Kombinasi tersebut memungkinkan pekerjaan dilihat dari perspektif pengguna, proses bisnis, kualitas data, dan implementasi teknis."],
core:["Administrasi Perkantoran & Tata Usaha","Dapodik & Data Management","Document Control & Kearsipan","Excel, Google Sheets & Power Query","Project Management","Digital Marketing & Social Media","Content Creation & Copywriting","AI Video Production","Live Streaming & Public Speaking","Full-Stack Web Development","ERP / SAP MM & Inventory","Pengajaran & Instructional Design","Problem Solving & Team Collaboration"],
avail:["Bersedia bekerja shift, perjalanan dinas, dan ditempatkan di seluruh Indonesia.","Terbiasa dengan tenggat dan target; mandiri maupun dalam tim.","Siap untuk peran on-site, hybrid, maupun remote."],
quick:[["Nama",CFG.name],["Basis",CFG.loc],["Pengalaman","Pendidikan · Pemerintahan · Logistik · Otomotif · Usaha Mandiri"],["Ketersediaan","Shift · Dinas · Seluruh Indonesia"]],
highlights:[
{n:3,h:"Pengalaman Lintas Fungsi Pendidikan",p:"Menjalankan empat tanggung jawab di SMP Negeri 2 Gambiran: tata usaha, pengelolaan Dapodik, koordinasi kurikulum, dan pengajaran (2022–2024)."},
{n:1,h:"Prestasi Terbaik — BBGP Jawa Timur",p:"Meraih peringkat pertama dalam Pelatihan Pengajaran Informatika bagi Guru SMP Jawa Timur, 2023 · 42 JP."},
{n:1,h:"AI & Creative Showreel",p:"Kompilasi pilihan karya video dan eksplorasi visual. Buka preview untuk menelusuri materi showreel.",href:"showreel"},
{n:3.69,dec:2,h:"Academic Excellence — PENS",p:"Lulusan Diploma 1 Teknologi Informasi dengan predikat Lulus dengan Pujian."}],
experience:[
{role:"Digital Marketing & Sales Support",org:"Indomobil / Nissan Banyuwangi",date:CFG.dt.nissan,tag:"Otomotif",
tags:["Content Pillar","Copywriting","CapCut","Canva","Adobe","Lead Support"],
lead:"Mendukung kegiatan digital marketing dan promosi showroom, dari perencanaan konten hingga publikasi di Instagram, TikTok, Facebook, dan platform digital lain.",
points:["Memproduksi materi visual, foto, dan video pendek (Reels dan TikTok) dengan CapCut, Canva, dan perangkat Adobe untuk komunikasi produk.","Menyusun copywriting yang menerjemahkan spesifikasi, teknologi, dan fitur keselamatan kendaraan menjadi informasi yang mudah dipahami calon pelanggan.","Menerapkan content pillar (produk, edukasi, lifestyle, human & storytelling, promosi) beserta kalender dan prioritas publikasi.","Membuat konten pendukung inquiry dan test drive, serta call-to-action untuk tindak lanjut prospek bersama tim sales.","Mencatat, memeriksa, dan merekap data prospek serta penjualan; memastikan data lengkap dan tepat sebelum laporan disusun.","Memantau respons konten dan perkembangan prospek, merespons pertanyaan audiens, lalu memperbaiki pendekatan dari hasil pengamatan.","Menyusun dokumentasi dan laporan aktivitas pemasaran serta penjualan."]},
 {role:"Administrative Support",org:"Perum BULOG Kanwil Jawa Timur",date:"2025–2026",tag:"Administrasi & Operasional",
 tags:["Administrasi","Dokumentasi","Dukungan Operasional"],
 lead:"Dukungan administrasi pada lingkungan kerja Perum BULOG Kanwil Jawa Timur.",
 points:["Menjalankan dukungan administrasi dan dokumentasi sesuai kebutuhan unit kerja."]},
{role:"Admin Tata Usaha, Admin Dapodik, Kaur Kurikulum & Guru",org:"SMP Negeri 2 Gambiran, Banyuwangi",date:CFG.dt.gambiran,tag:"Pendidikan",
tags:["Dapodik","Excel & Power Query","Mail Merge","Document Control","Penjadwalan","Inventaris","Project-Based Learning"],
lead:"Empat peran berjalan bersamaan: administrasi sekolah, pengelolaan data pendidikan, pengaturan kurikulum dan jadwal, serta mengajar Bahasa Inggris dan Informatika.",
groups:[
{title:"Administrasi Tata Usaha",points:["Mengelola surat masuk dan keluar: buku agenda, distribusi, penomoran, dan penyiapan surat resmi sekolah.","Menyusun surat, laporan, edaran, dan dokumen resmi dengan Word dan Google Docs; memakai Mail Merge untuk surat massal dan undangan.","Mengelola arsip fisik dan digital dengan struktur folder dan penamaan konsisten agar mudah ditemukan kembali.","Menangani administrasi kesiswaan (data peserta didik, mutasi, kelengkapan dokumen) dan kepegawaian guru serta tenaga kependidikan.","Melayani kebutuhan administrasi kepala sekolah, guru, siswa, orang tua, dan pihak eksternal."]},
{title:"Admin Dapodik",points:["Menginput dan memperbarui data satuan pendidikan, peserta didik, PTK, rombongan belajar, pembelajaran, dan sarana prasarana.","Memvalidasi data terhadap dokumen sumber, memperbaiki ketidaksesuaian, kesalahan input, dan potensi data ganda.","Melakukan sinkronisasi ke server pusat sesuai jadwal serta menindaklanjuti pesan kesalahan hasil validasi.","Mencocokkan data Dapodik dengan data internal sekolah memakai VLOOKUP, XLOOKUP, IF, COUNTIF, dan PivotTable.","Berkoordinasi dengan kepala sekolah, guru, dan tenaga kependidikan untuk pemenuhan data; menjaga backup data."]},
{title:"Administrasi Kurikulum dan Penjadwalan",points:["Menyusun dan mengelola jadwal pelajaran, pembagian tugas mengajar, dan kalender pendidikan; menangani perubahan jadwal sesuai kebutuhan.","Mengoordinasikan pengumpulan dan pemeriksaan perangkat pembelajaran guru: modul ajar, silabus, program tahunan, dan program semester.","Menyusun dan menyesuaikan jadwal asesmen, ujian, dan kegiatan akademik.","Merekap data akademik dan nilai dengan Excel dan Google Sheets, lalu menyajikannya dalam tabel, grafik, dan laporan ringkasan.","Berkoordinasi dengan kepala sekolah, wakil kepala sekolah, dan guru terkait kebutuhan administrasi kurikulum."]},
{title:"Inventaris dan Sarana Prasarana",points:["Mencatat dan memperbarui inventaris barang serta sarana prasarana, dan memeriksa kesesuaiannya dengan kondisi di lapangan.","Mendokumentasikan perubahan, kerusakan, dan kebutuhan pengadaan; menyusun catatan kebutuhan perlengkapan kantor dan fasilitas.","Menyiapkan informasi inventaris untuk laporan pimpinan."]},
{title:"Pelaporan, Dokumentasi, dan Koordinasi",points:["Menyusun laporan kurikulum, data pendidikan, dan dokumentasi kegiatan; menyajikannya dengan PowerPoint dan Google Slides.","Menyiapkan jadwal rapat, undangan, notulen, dan laporan tindak lanjut, serta mengoordinasikan pembagian tugas pelaksana kegiatan.","Mengumpulkan dokumen dan data dari guru melalui Google Drive, OneDrive, Google Forms, dan Microsoft Forms.","Berkoordinasi lewat email, WhatsApp, Google Meet, dan Microsoft Teams."]},
{title:"Pembelajaran dan Pengembangan Kompetensi",points:["Mengajar Bahasa Inggris dan Informatika dengan pendekatan berbasis proyek; mengelola kelas dan menjaga keterlibatan peserta didik.","Melatih komunikasi dan presentasi siswa melalui aktivitas pembelajaran, serta mendampingi guru memakai sistem digital.","Meraih Peringkat Pertama Pelatihan Pengajaran Informatika Guru SMP Jawa Timur, BBGP Jawa Timur, 2023 (42 JP)."]}]},
{role:"Web Developer Mandiri / Founder",org:"ChikaByte Digital — Usaha Mandiri",date:CFG.dt.xtend,tag:"Usaha Mandiri",
tags:["PHP","Laravel","CodeIgniter","React","Android","MySQL","cPanel","VPS"],
lead:"Menganalisis kebutuhan pengguna dan klien untuk menentukan kebutuhan sistem, lalu membangun dan merawat aplikasinya sampai berjalan.",
points:["Merancang struktur aplikasi, database, alur kerja, dan business logic.","Mengembangkan aplikasi web dan Android untuk sekolah dan usaha kecil.","Membangun fitur pencatatan, pengelolaan data, administrasi, dan pelaporan.","Mengelola proses dari perencanaan, implementasi, dan pengujian hingga deployment dan revisi.","Menyusun dokumentasi teknis, serah terima, serta mengelola hosting, domain, dan database."]},
{role:"Guru Bahasa Inggris",org:"SMP Negeri 1 Rogojampi",date:CFG.dt.rogojampi,tag:"Paruh Waktu",
tags:["Kelas VII–IX","Perangkat Pembelajaran","Evaluasi"],
lead:"Penugasan mengajar Bahasa Inggris untuk kelas VII, VIII, dan IX.",
points:["Mengajar kelas VII, VIII, dan IX; menyusun perangkat pembelajaran dan evaluasi.","Membimbing kegiatan akademik dan non-akademik siswa."]},
{role:"Private English Teacher",org:"Les Privat",date:CFG.dt.privat,tag:"Paruh Waktu",
tags:["Speaking","Listening","Reading","Writing"],
lead:"Pengajaran privat sesuai kebutuhan masing-masing siswa.",
points:["Mengajar speaking, listening, reading, dan writing sesuai kebutuhan siswa.","Menyusun materi personal dan mengevaluasi perkembangan dari sesi ke sesi."]},
{role:"Staf Administrasi",org:"Kecamatan Gondang, Mojokerto",date:CFG.dt.gondang,tag:"Pemerintahan",
tags:["Korespondensi","Kearsipan","Pelayanan Masyarakat"],
lead:"Menangani administrasi perkantoran dan pelayanan administrasi masyarakat.",
points:["Mengelola surat masuk, surat keluar, dan dokumentasi; merapikan arsip untuk kebutuhan pimpinan.","Mendukung operasional kantor dan pengelolaan berkas pelayanan."]}],
projects:[
{title:"Raga PC Care v5.1",meta:"Utilitas Desktop Windows",year:"Berkelanjutan",tags:["Desktop & Tooling","AI & Kreatif"],wide:true,
short:"Aplikasi utilitas Windows dengan PowerShell + WPF/XAML dan peluncur C#, dikembangkan dengan alur kompilasi terpisah dan status uji yang transparan.",
background:"Kebutuhan perawatan PC yang ripetitif dan tersebar di banyak langkah manual, sementara keluaran model AI tidak bisa dianggap teruji hanya karena kodenya terlihat benar.",
work:["Mengembangkan dan mendokumentasikan aplikasi utilitas Windows Raga PC Care v5.1 dengan PowerShell, WPF/XAML, dan peluncur C#.","Memisahkan tahap code generation, kompilasi di lingkungan ber-compiler, dan pengujian nyata.","Mencatat status uji secara transparan: teruji vs belum teruji.","Menyusun handoff markdown agar pekerjaan bisa dilanjutkan tanpa kehilangan konteks."],
stack:["PowerShell","WPF / XAML","C#","Agentic Coding","CI Runner","Technical Documentation"],
impact:"Utilitas terdokumentasi dengan jalur build yang jelas dan status pengujian yang jujur — bukan sekadar kode yang tampak jalan."},
{title:"Fokus Abadi Mobil Indonesia",meta:"Website & Progressive Web App Otomotif",year:"2026",tags:["Web & PWA"],
href:"./projects/fokus-abadi-mobil/",
short:"Website katalog mobil bekas untuk pasar Surabaya dan Jawa Timur, dilengkapi informasi layanan, galeri unit, simulasi cicilan, serta jalur kontak pelanggan.",
background:"Calon pembeli membutuhkan satu kanal digital yang membantu mereka mengenali unit, memahami layanan, memperkirakan cicilan, dan menghubungi showroom sebelum datang.",
work:["Membangun website responsif untuk memperkenalkan katalog mobil bekas dan layanan showroom di Surabaya serta wilayah Jawa Timur.","Menyusun bagian katalog dan galeri unit, informasi tukar tambah, kredit, body repair, dan painting.","Menghadirkan simulasi cicilan sebagai sarana awal bagi calon pelanggan untuk memperkirakan pembiayaan.","Menambahkan manifest aplikasi dan service worker sebagai fondasi Progressive Web App (PWA).","Menyiapkan struktur publikasi website melalui GitHub Pages."],
stack:["HTML","CSS","JavaScript","Web App Manifest","Service Worker","Progressive Web App","GitHub Pages"],
impact:"Kanal digital terpadu untuk memperkenalkan unit dan layanan showroom, membantu eksplorasi awal calon pelanggan, serta memudahkan akses dari perangkat mobile."},
{title:"P5 Digital Marketing & Project Management",meta:"SMP Negeri 2 Gambiran",year:CFG.dt.gambiranShort,tags:["Sistem Sekolah","AI & Kreatif"],wide:true,
short:"Merancang dan mengelola Projek Penguatan Profil Pelajar Pancasila bertema digital marketing, dengan alur proyek terukur dari perencanaan sampai gelar karya.",
background:"Hasil proyek siswa sering berhenti sebagai laporan kertas, padahal topiknya justru tentang promosi digital yang butuh karya nyata.",
work:["Merumuskan tujuan, ruang lingkup, timeline, dan milestone bersama guru fasilitator, lalu membagi peran tim dan kelompok siswa.","Membimbing riset audiens serta pemilihan produk, pesan utama, dan platform (Instagram, TikTok, Facebook, YouTube).","Mengajarkan strategi konten: content pillar, kalender konten, copywriting, caption, dan call-to-action.","Mendampingi produksi poster dengan Canva dan video pendek dengan CapCut, termasuk pemeriksaan kualitas visual dan pesan sebelum tayang.","Memantau progres, tenggat, dan kendala; menyusun rubrik asesmen yang menghubungkan dimensi profil pelajar Pancasila (kreatif, bernalar kritis, gotong royong, mandiri) dengan hasil karya.","Memfasilitasi presentasi dan gelar karya, mengevaluasi hasil bersama siswa, serta menyusun dokumentasi dan laporan projek."],
stack:["Project Management","Content Strategy","Canva","CapCut","Rubrik Asesmen","Stakeholder Communication"],
impact:"Siswa menghasilkan karya promosi yang benar-benar dipublikasikan, dengan penilaian yang terhubung ke dimensi profil pelajar Pancasila."},
{title:"Rapor Digital",meta:"SMP Negeri 2 Gambiran",year:CFG.dt.gambiranShort,tags:["Sistem Sekolah"],
short:"Satu alur untuk entri nilai, pengolahan, dan cetak rapor — menggantikan rekap manual yang berulang tiap akhir semester.",
background:"Nilai siswa diketik ulang di beberapa berkas berbeda sebelum menjadi rapor; lambat, rawan salah, dan menumpuk di akhir semester.",
work:["Memetakan alur penilaian yang berjalan bersama guru dan bagian kurikulum.","Merancang struktur basis data untuk nilai, mata pelajaran, dan data siswa.","Membangun modul entri nilai, pengolahan, serta cetak rapor sesuai format sekolah.","Melatih guru memakai sistem dan memperbaiki bagian yang menghambat pemakaian harian."],
stack:["PHP","MySQL","JavaScript","Desain Skema Relasional","Logika Pelaporan"],
impact:"Guru memasukkan nilai di satu tempat, dan penyusunan rapor menjadi siklus yang berulang rapi."},
{title:"Presensi Digital",meta:"SMP Negeri 2 Gambiran",year:CFG.dt.gambiranShort,tags:["Sistem Sekolah"],
short:"Pencatatan kehadiran harian beserta rekapnya, tanpa pengetikan ulang dari lembar kertas.",
background:"Rekap kehadiran disalin manual dari lembar harian ke laporan periodik, memakan waktu dan sulit ditelusuri saat ada selisih.",
work:["Membangun modul input harian dan rekap per periode.","Menata struktur data agar laporan dapat ditarik kapan saja.","Menyederhanakan antarmuka supaya cepat dipakai di tengah jam mengajar."],
stack:["PHP","MySQL","JavaScript","Analisis Alur Kerja"],
impact:"Data kehadiran menjadi terstruktur dan bisa ditelusuri, menggantikan tumpukan lembar rekap manual."},
{title:"Galeri Kling AI",meta:"Produksi Video AI",year:"Berkelanjutan",tags:["AI & Kreatif"],
short:"Delapan karya video AI terbit di galeri publik Kling AI, dengan karya terpopuler mencapai 279 likes.",
background:"Konsistensi karakter dan kontinuitas antar shot adalah bagian tersulit dari produksi video berbasis AI.",
work:["Menyusun konsep, prompt, dan desain karakter untuk tiap klip.","Menjaga kontrol kontinuitas antar shot dan meninjau hasil gerak sebelum lanjut ke post-production.","Melakukan quality control visual sebelum publikasi."],
stack:["Kling AI 3.0","Seedance 1.5 Pro","Higgsfield","Google Flow","Shot Planning","Color Grading"],
impact:"Delapan karya terpublikasi di galeri publik, dengan penerimaan audiens yang terukur."},
{title:"Sistem Prompt & Handoff Lintas Model",meta:"Alur Kerja AI",year:"Berkelanjutan",tags:["AI & Kreatif","Desktop & Tooling"],
short:"Sistem prompt dan handoff lintas Gemini, ChatGPT, dan Claude untuk mempercepat transisi dari ide ke draf terstruktur lalu eksekusi teknis.",
background:"Perpindahan antar model sering menghilangkan konteks, sehingga pekerjaan harus diulang dari awal.",
work:["Menetapkan standar prompt dan format keluaran yang konsisten antar model.","Menyusun dokumen handoff agar konteks teknis tetap utuh saat berpindah alat.","Menentukan batas scope alat: kapan memakai chat, sandbox/CLI, atau CI runner."],
stack:["Prompt Engineering","Gemini","ChatGPT","Claude","NotebookLM","Handoff Documentation"],
impact:"Perpindahan antar model tidak lagi menghapus konteks, dan pekerjaan teknis bisa dilanjutkan tanpa mengulang brief."},
{title:"Sistem Informasi Perpustakaan",meta:"SMK Negeri 1 Banyuwangi · Tugas Akhir D1",year:"2013",tags:["Sistem Sekolah"],
short:"Digitalisasi katalog dan pencatatan perpustakaan sekolah — sistem pertama yang dibangun untuk institusi nyata.",
background:"Data koleksi dan pencatatan perpustakaan masih dikelola manual sehingga pencarian dan penelusuran lambat.",
work:["Menganalisis kebutuhan pencatatan perpustakaan sekolah.","Merancang struktur data buku dan catatan perpustakaan.","Membangun antarmuka pengelolaan dan pencarian koleksi."],
stack:["Pemrograman Web","Desain Basis Data","Analisis Sistem"],
impact:"Diterima sebagai tugas akhir D1 di PENS dan menjadi titik awal membangun perangkat lunak untuk pengguna nyata."},
{title:"Portfolio Prima Raga Anyani",meta:"{{site}}",year:"Berkelanjutan",tags:["Web Personal"],
short:"Satu tempat yang menampilkan karya, tulisan, dan cara kerja — sekaligus CV yang bisa diunduh langsung.",
background:"Karya dan tulisan tersebar di banyak tempat sehingga sulit dilihat sebagai satu kesatuan.",
work:["Merancang dan membangun situs portfolio serta halaman CV secara mandiri.","Mengelola hosting, domain, dan konten.","Menyediakan ekspor CV ke PDF langsung dari halaman."],
stack:["Full-Stack Development","cPanel","VPS","Personal Branding"],
impact:"Portfolio aktif yang sekaligus menjadi tempat bereksperimen sebelum ide diterapkan pada proyek lain."},
{title:"AI & Creative Showreel",meta:"Video Production · AI Visual",year:"2026",tags:["AI & Kreatif"],href:"./projects/showreel/",
short:"Kumpulan karya video, eksperimen visual, dan eksplorasi produksi kreatif berbasis AI. Halaman showcase khusus dengan akses langsung ke seluruh materi.",
background:"Showreel menjadi ruang kurasi untuk menampilkan hasil eksplorasi visual dan produksi video dalam satu tempat yang mudah ditinjau.",
work:["Mengkurasi karya video dan eksperimen visual pilihan.","Mengeksplorasi prompt, komposisi, gerak kamera, pencahayaan, dan kontinuitas visual.","Menyusun materi agar recruiter atau calon kolaborator dapat meninjau karya dengan cepat."],
stack:["AI Video Production","Kling AI","Seedance","Google Flow","Visual Storytelling","Editing & Color Grading"],
impact:"Satu halaman terpusat untuk meninjau kumpulan karya kreatif dan membuka folder showreel."},
{title:"UMKM BeLike",meta:"Mobile App · UMKM Operations",year:"Concept 2026",tags:["Mobile Apps","Product Concept"],href:"./projects/umkm-belike/",short:"Konsep aplikasi mobile untuk membantu usaha kecil mengelola katalog, pesanan, stok, dan ringkasan penjualan dalam satu alur sederhana.",background:"Banyak usaha kecil mengelola pesanan, stok, dan catatan penjualan melalui chat serta catatan terpisah. Informasi mudah tercecer saat transaksi meningkat.",work:["Merancang alur katalog produk dan pencatatan pesanan.","Menyusun ringkasan penjualan dan pemantauan stok.","Membuat prototipe antarmuka mobile dengan data simulasi."],stack:["Mobile-first UI","HTML / CSS / JavaScript","Product Design","Local Demo Data"],impact:"Konsep prototipe untuk memperlihatkan bagaimana operasional UMKM dapat dirapikan melalui satu aplikasi ringan."},
{title:"AutoCare Mobile",meta:"Mobile App · Vehicle Companion",year:"Concept 2026",tags:["Mobile Apps","Product Concept"],href:"./projects/autocare-mobile/",short:"Konsep aplikasi pendamping kendaraan untuk mencatat servis, pengeluaran, konsumsi BBM, dan pengingat perawatan berkala.",background:"Riwayat perawatan kendaraan dan jadwal servis sering tersimpan di nota atau ingatan pemilik sehingga sulit ditelusuri.",work:["Menyusun profil kendaraan dan riwayat servis.","Merancang pengingat perawatan berkala dan pajak.","Membuat ringkasan biaya kendaraan dengan data contoh."],stack:["Mobile-first UI","Service History","Reminder UX","Product Design"],impact:"Konsep aplikasi untuk membantu pemilik kendaraan menjaga riwayat perawatan secara terstruktur."},
{title:"SekolahKu Mobile",meta:"Mobile App · School Companion",year:"Concept 2026",tags:["Mobile Apps","Product Concept","Sistem Sekolah"],href:"./projects/sekolahku-mobile/",short:"Konsep aplikasi pendamping sekolah yang menyatukan jadwal, pengumuman, presensi, dan ringkasan aktivitas siswa.",background:"Informasi sekolah tersebar di banyak kanal sehingga siswa dan orang tua perlu membuka beberapa sumber untuk mengetahui agenda harian.",work:["Merancang dashboard siswa dan agenda harian.","Menyusun tampilan pengumuman serta ringkasan presensi.","Menghubungkan konsep dengan pengalaman sistem Rapor Digital dan Presensi Digital."],stack:["Mobile-first UI","Education Technology","Dashboard UX","Product Design"],impact:"Konsep ekosistem sekolah yang memperluas pengalaman administrasi digital ke perangkat mobile."},
{title:"PromptFlow AI",meta:"Mobile App · AI Workflow",year:"Concept 2026",tags:["Mobile Apps","Product Concept","AI & Kreatif"],href:"./projects/promptflow-ai/",short:"Konsep aplikasi mobile untuk menyimpan, mengelompokkan, menyempurnakan, dan memindahkan prompt antar-model AI.",background:"Prompt dan konteks kerja sering tercecer di banyak percakapan sehingga sulit digunakan kembali atau dipindahkan ke model lain.",work:["Merancang prompt library dengan kategori dan pencarian.","Menyusun template prompt dan catatan konteks.","Membuat alur handoff prompt yang bisa disalin ke model lain."],stack:["Mobile-first UI","Prompt Engineering","AI Workflow","Product Design"],impact:"Konsep pengelola prompt yang melanjutkan eksperimen sistem handoff lintas model ke pengalaman mobile."}
],
skills:{
"Administrasi & Data":[
["Administrasi perkantoran & tata usaha","Mahir","Kecamatan dan sekolah — korespondensi, notulen, pelaporan"],
["Dapodik & data pendidikan","Mahir","Tiga tahun: entri, validasi, sinkronisasi, backup dan restore"],
["Document control & kearsipan","Mahir","Struktur folder, penomoran surat, arsip fisik dan digital"],
["Excel tingkat lanjut","Mahir","VLOOKUP, XLOOKUP, INDEX-MATCH, SUMIFS, COUNTIFS, PivotTable"],
["Power Query & dashboard","Terampil","Data cleaning, transformasi, dan penyajian laporan"],
["Google Sheets lanjutan","Terampil","QUERY, IMPORTRANGE, ARRAYFORMULA, FILTER, UNIQUE"],
["Validasi & rekonsiliasi data","Mahir","Cek data kosong dan ganda, pencocokan dengan dokumen sumber"],
["Mail Merge & dokumen massal","Mahir","Surat resmi, edaran, dan undangan sekolah"]],
"ERP, Pengadaan & Inventory":[
["SAP MM — Procure to Pay","Terampil","PR (ME51N), PO (ME21N/22N/23N), GR (MIGO), Invoice Verification (MIRO)"],
["SAP MM — Master Data","Terampil","Material master dan vendor master"],
["SAP MM — Stock & Monitoring","Terampil","MMBE, MB52, ME2N, ME2L"],
["Accurate","Terampil","Pencatatan transaksi dan inventory"],
["Stock opname & kartu stok","Terampil","Pencocokan fisik dengan catatan sistem"],
["Inventaris & sarana prasarana","Mahir","Pencatatan aset sekolah, kerusakan, dan kebutuhan pengadaan"],
["Dokumentasi supplier & surat jalan","Terampil","Kelengkapan dokumen pengadaan"]],
"Digital Marketing & Kreatif":[
["Content strategy & content pillar","Terampil","Produk, edukasi, lifestyle, human & storytelling, promosi"],
["Copywriting & caption","Mahir","Spesifikasi teknis jadi bahasa calon pembeli; hook dan CTA"],
["Kalender konten & campaign planning","Terampil","Prioritas publikasi lintas Instagram, TikTok, Facebook, YouTube"],
["Audience research","Terampil","Riset audiens untuk kampanye dan proyek siswa"],
["Lead generation support","Terampil","Konten pendukung inquiry, test drive, dan tindak lanjut prospek"],
["Editing video pendek","Mahir","CapCut, After Effects, DaVinci Resolve untuk Reels dan TikTok"],
["Desain visual","Terampil","Canva, Photoshop, Illustrator — poster dan materi promosi"],
["Live streaming & hosting","Terampil","TikTok Live, interaksi audiens, presentasi produk"],
["Public speaking & presentasi","Mahir","Pengajaran, gelar karya, dan komunikasi di depan kamera"]],
"AI Video & Multimodal":[
["Kling AI 3.0","Terampil","Text-to-video dan image-to-video; galeri publik 8 karya terbit"],
["Seedance 1.5 Pro","Terampil","Generasi klip dengan kontrol konsistensi karakter dan scene"],
["Higgsfield","Terampil","Eksplorasi gerak kamera dan gaya sinematik"],
["Google Flow","Terampil","Alur kerja video dan sekuens visual"],
["Structured visual prompting","Mahir","Rasio 9:16, safe zone tipografi, pencahayaan, lensa, palet warna"],
["Kontinuitas karakter & shot planning","Terampil","Desain karakter, kontrol kontinuitas, review gerak"],
["Post-production & QC","Terampil","Color grading, pemeriksaan visual dan pesan sebelum tayang"],
["Sora","Eksploratif","Pemahaman kapabilitas generasi video dan batas penggunaannya"]],
"AI Ecosystems & Agentic":[
["Gemini (App, Live, Multimodal)","Mahir","Asisten lintas teks, file, gambar, dan suara real-time"],
["Google AI Studio","Terampil","Uji prompt dan API, structured output sebelum produksi"],
["Google Antigravity","Terampil","IDE agent-first untuk analisis kode dan refactor lintas codebase"],
["Gemini CLI","Terampil","Agen terminal untuk olah file dan skrip shell"],
["NotebookLM","Terampil","Riset berbasis sumber dengan sitasi dan Audio Overviews"],
["Workspace with Gemini","Terampil","Otomasi Docs, Sheets, Slides, Gmail, dan Drive"],
["ChatGPT (Deep Research & Writing)","Mahir","Riset mendalam, penyusunan draf, dan iterasi copy"],
["ChatGPT Data Analysis / Python Sandbox","Terampil","Pengolahan data, perhitungan, dan pemeriksaan hasil"],
["Custom GPTs & Connectors","Eksploratif","Pemetaan kapabilitas integrasi dan otomatisasi"],
["OpenAI Codex (CLI & Coding Agent)","Terampil","Analisis kode, refactor, dan otomatisasi skrip build"],
["Claude (Artifacts, Projects)","Mahir","Dokumen kerja, artefak interaktif, dan konteks proyek"],
["Claude Code (Agentic CLI)","Terampil","Alur multi-file dan eksekusi teknis berbasis terminal"],
["MCP / Connectors","Eksploratif","Pemahaman arsitektur integrasi lintas aplikasi"],
["z.ai GLM","Terampil","Alternatif model untuk draf, ringkasan, dan brainstorming"],
["Prompt engineering & handoff system","Mahir","Standar prompt dan dokumen serah terima lintas model"],
["AI-assisted build automation","Terampil","Otomasi skrip build di lingkungan hibrida PowerShell / WPF / C# dan CI"],
["Technical debugging & code review","Terampil","Penelaahan log, audit diff, dan pemetaan risiko teknis"],
["Verification & safety discipline","Mahir","Memisahkan code generation, kompilasi nyata, dan status uji"]],
"Web Development & Database":[
["PHP (Native, OOP, PDO)","Mahir","Sistem sekolah dan aplikasi klien sejak 2022"],
["Laravel","Terampil","Pengembangan aplikasi full-stack"],
["CodeIgniter","Terampil","Pengembangan aplikasi full-stack"],
["React & JavaScript","Terampil","Antarmuka aplikasi web"],
["REST API","Terampil","Integrasi data antar modul dan layanan"],
["MySQL & PostgreSQL","Mahir","JOIN, normalisasi, backup, dan pemulihan"],
["Firebase","Terampil","Data aplikasi ringan dan prototipe"],
["WordPress, cPanel & VPS","Terampil","Deployment, hosting, domain, dan pemeliharaan"],
["Aplikasi Android","Terampil","Pengembangan aplikasi untuk kebutuhan sekolah dan usaha kecil"]],
"Pengajaran & Instructional Design":[
["Perangkat pembelajaran","Mahir","ATP, modul ajar, silabus, prota, promes, LKPD, rubrik asesmen"],
["Metode pembelajaran","Mahir","Communicative, Task-Based, Contextual, Project-Based, Problem-Based"],
["Differentiated & scaffolding","Terampil","Inquiry, Game-Based, Collaborative, dan penyesuaian level kelas"],
["Bahasa Inggris","Mahir","Listening, speaking, reading, writing, grammar, dan genre teks"],
["Informatika","Mahir","Computational thinking, algoritma, literasi & keamanan digital, HTML/CSS/JS, database"],
["Pendampingan guru","Terampil","Onboarding sistem digital dan penyempurnaan berdasarkan masukan"]],
"Project Management":[
["Requirement gathering & scope","Mahir","Analisis kebutuhan, ruang lingkup, dan prioritas"],
["Timeline & milestone","Mahir","Perencanaan dan pemantauan tenggat"],
["Issue tracking & problem solving","Terampil","Pemantauan kendala dan penyelesaiannya"],
["Stakeholder communication","Mahir","Kepala sekolah, guru, tim sales, dan klien"],
["Testing, QC & serah terima","Mahir","Pengujian, kontrol kualitas, dokumentasi, dan handover"]]},
matrix:[
["Coding & Agen","Antigravity, Gemini CLI, AI Studio","Codex (CLI / Cloud)","Claude Code","Refactor, skrip build, audit diff"],
["Riset & Dokumen","NotebookLM, AI Mode","Deep Research, Writing","Projects, Artifacts","Ringkasan sumber, SOP, spesifikasi"],
["Visual & Media","Flow, Gemini Media","Image Gen / Edit, Sora","Diagram & UI Artifacts","Konsep 9:16, variasi aset, storyboard"],
["Integrasi","Workspace, Extensions","Connectors, Custom GPTs","MCP, Connectors","Otomatisasi alur lintas aplikasi"]],
tools:[
{h:"Office & Workspace",p:"Microsoft 365 (Word, Excel, PowerPoint, Outlook, Teams, OneDrive, SharePoint, Planner, Forms). Google Workspace (Docs, Sheets, Slides, Drive, Forms, Meet, Calendar)."},
{h:"Data & ERP",p:"Dapodik, SAP R/3 dan S/4HANA modul MM, Accurate, MySQL, PostgreSQL."},
{h:"Desain & Video",p:"Canva, Photoshop, Illustrator, CapCut, After Effects, DaVinci Resolve, TikTok Studio."},
{h:"AI Video",p:"Seedance 1.5 Pro, Kling AI 3.0, Higgsfield, Flow (Google)."},
{h:"AI Productivity & Agentic",p:"ChatGPT, Claude, Gemini, z.ai GLM. Antigravity, Gemini CLI, Codex, Claude Code, NotebookLM, Google AI Studio."},
{h:"Web Development",p:"PHP, Laravel, CodeIgniter, React, JavaScript, HTML5, CSS3, REST API, Firebase, WordPress, cPanel, VPS."},
{h:"Excel & Sheets",mono:true,p:"Formula: IF, IFS, VLOOKUP, XLOOKUP, INDEX-MATCH, SUMIFS, COUNTIFS, AVERAGEIFS, TEXTJOIN, DATEDIF, NETWORKDAYS.\nData: PivotTable, PivotChart, Slicer, Power Query, Data Validation, Conditional Formatting, dashboard.\nSheets: QUERY, IMPORTRANGE, ARRAYFORMULA, FILTER, UNIQUE."},
{h:"SAP MM",mono:true,p:"Material & Vendor Master; PR (ME51N); PO (ME21N, ME22N, ME23N); Goods Receipt (MIGO); Invoice Verification (MIRO); stok (MMBE, MB52); monitoring PO (ME2N, ME2L)."},
{h:"Dapodik",p:"Profil sekolah, peserta didik (registrasi, mutasi, kelulusan), PTK, rombel, pembelajaran, sarpras, validasi, sinkronisasi, backup dan restore."}],
flows:[
{h:"Alur Dokumen",steps:["Intake","Klasifikasi","Verifikasi","Data Entry","Document Control","Pelaporan","Pengarsipan","Tindak Lanjut"],p:"Setiap dokumen punya jejak: dari mana datang, siapa memverifikasi, dan di mana disimpan."},
{h:"Kontrol Kualitas Data",steps:["Standar Input","Cek Kosong & Ganda","Rekonsiliasi","Backup","Jejak Perubahan"],p:"Data dicocokkan dengan dokumen sumber sebelum dipakai untuk laporan atau sinkronisasi."},
{h:"Alur Pemasaran",steps:["Audience","Content","Engagement","Conversion","Result"],p:"Evaluasi dan perbaikan berkelanjutan berdasarkan respons audiens dan perkembangan prospek."},
{h:"Alur Video AI",steps:["Konsep","Prompt","Desain Karakter","Kontrol Kontinuitas","Shot Planning","Generasi Klip","Review Gerak","Post-Production","QC"],p:"Klip tidak lanjut ke tahap berikutnya sebelum gerak dan kontinuitasnya diperiksa."}],
pm:["Requirement gathering dan analisis kebutuhan","Penentuan ruang lingkup dan prioritas","Timeline dan milestone","Pemantauan progres dan tenggat","Issue tracking dan problem solving","Komunikasi dengan stakeholder","Pengujian, quality control, dan serah terima"],
verify:["Memisahkan secara tegas antara code generation, kompilasi di lingkungan ber-compiler, dan status pengujian nyata.","Mencatat hasil dengan status jujur: teruji vs belum teruji — tanpa menyamakan keduanya.","Memahami batas alat: model chat tidak memiliki compiler biner di sesi web; eksekusi nyata butuh shell, runner, atau CI.","Melakukan pemeriksaan kritis atas keluaran AI sebelum dipakai untuk data, dokumen resmi, atau kode produksi."],
timeline:[
{d:"2012",t:"Lulus **SMK Negeri 1 Banyuwangi** — Teknik Komputer dan Jaringan · Masuk D1 Teknologi Informasi PENS",c:"pendidikan"},
{d:CFG.dt.d1,t:"Menyelesaikan **D1 Teknologi Informasi PENS** · IPK 3,69 · Lulus dengan Pujian · Tugas akhir: Sistem Informasi Perpustakaan SMKN 1 Banyuwangi",c:"pendidikan"},
{d:CFG.dt.gondang,t:"**Staf Administrasi**, Kecamatan Gondang, Mojokerto",c:"karier"},
{d:"2018",t:"Masuk **S1 Pendidikan Bahasa Inggris**, Universitas PGRI Banyuwangi",c:"pendidikan"},
{d:CFG.dt.esa,t:"**English Students' Association**, Universitas PGRI Banyuwangi",c:"karier"},
{d:CFG.dt.relawan,t:"**Relawan Pendidikan & Literasi Digital**",c:"karier"},
{d:CFG.dt.privat,t:"**Private English Teacher** — les privat speaking, listening, reading, writing",c:"karier"},
{d:CFG.dt.rogojampi,t:"**Guru Bahasa Inggris** (paruh waktu), SMP Negeri 1 Rogojampi — kelas VII, VIII, IX",c:"karier"},
{d:CFG.dt.xtend,t:"**Web Developer Mandiri / Founder — ChikaByte Digital** · Aplikasi web dan Android untuk sekolah dan usaha kecil",c:"proyek"},
{d:"Agu 2022",t:"Lulus **S.Pd. Pendidikan Bahasa Inggris**, Universitas PGRI Banyuwangi · IPK 3,21",c:"pendidikan"},
{d:CFG.dt.gambiranShort,t:"**Admin Tata Usaha, Admin Dapodik, Kaur Kurikulum & Guru** — SMP Negeri 2 Gambiran · empat peran bersamaan",c:"karier"},
{d:CFG.dt.panitia,t:"**Panitia Kegiatan Akademik & Non-Akademik Sekolah**",c:"karier"},
{d:CFG.dt.bbgp,t:"Pelatihan Pengajaran Informatika Guru SMP Jawa Timur, BBGP Jawa Timur · 42 JP · **Peringkat Pertama**",c:"pencapaian"},
{d:CFG.dt.cert,t:"Sertifikat diterbitkan — **No. 0352/B7.4/PP.01.03/2024**",c:"pencapaian"},
{d:"2025–2026",t:"**Administrative Support**, Perum BULOG Kanwil Jawa Timur",c:"karier"},
 {d:CFG.dt.nissan,t:"**Digital Marketing & Sales Support**, Indomobil / Nissan Banyuwangi",c:"karier"},
{d:"Berkelanjutan",t:"**Raga PC Care v5.1**, paket promosi 9:16, galeri Kling AI (8 karya terbit), dan riset mandiri",c:"proyek"}],
edu:[
{school:"Universitas PGRI Banyuwangi",deg:"S.Pd. — Pendidikan Bahasa Inggris",yr:CFG.dt.s1,meta:"IPK 3,21"},
{school:"Politeknik Elektronika Negeri Surabaya (PENS)",deg:"A.P.Kom. — D1 Teknologi Informasi",yr:CFG.dt.d1,meta:"IPK 3,69 · Lulus dengan Pujian"},
{school:"SMK Negeri 1 Banyuwangi",deg:"Teknik Komputer dan Jaringan",yr:CFG.dt.smk,meta:""}],
cert:{name:"Pelatihan Pengajaran Informatika Guru SMP Jawa Timur",org:"BBGP Jawa Timur",date:CFG.dt.bbgp+" · 42 JP",no:"Sertifikat No. 0352/B7.4/PP.01.03/2024",rank:"Peringkat Pertama"},
orgs:[["English Students' Association — Universitas PGRI Banyuwangi",CFG.dt.esa],["Panitia Kegiatan Akademik & Non-Akademik Sekolah",CFG.dt.panitia],["Relawan Pendidikan & Literasi Digital",CFG.dt.relawan]],
pubs:[
{t:"Universal Economic State Graph (UESG)",k:"Karya Konseptual",d:"Kerangka pemodelan keadaan ekonomi sebagai graf — membaca sistem ekonomi lewat struktur, bukan sekadar angka."},
{t:"UTHM — Volume 0",k:"Karya Konseptual",d:"Volume pembuka yang meletakkan dasar istilah dan kerangka berpikir bagi seri tulisan berikutnya."},
{t:"GENESIS",k:"Karya Konseptual",d:"Eksplorasi tentang asal-usul sistem dan bagaimana struktur mulai terbentuk dari komponen paling sederhana."},
{t:"LUMBRAVEST",k:"Karya Konseptual",d:"Gagasan pengelolaan sumber daya dan nilai jangka panjang yang ditulis sebagai kerangka kerja."},
{t:"Integrasi STEM, AI, dan Kearifan Lokal",k:"Artikel Pendidikan",d:"Mempertemukan sains, teknologi, dan kecerdasan buatan dengan konteks budaya setempat di ruang kelas."}],
bios:{
singkat:{title:"Biografi Singkat",text:["Prima Raga Anyani adalah profesional lintas bidang yang menggabungkan administrasi dan pengelolaan data, digital marketing, produksi video berbasis AI, serta pengembangan web. Berlatar Teknologi Informasi (PENS) dan Pendidikan Bahasa Inggris (Universitas PGRI Banyuwangi), ia menjalankan empat peran di SMP Negeri 2 Gambiran pada periode 2022–2024, dilanjutkan dukungan administrasi di Perum BULOG Kanwil Jawa Timur pada 2025–2026 sebelum bergerak ke pemasaran digital otomotif. Ia juga menjalankan usaha mandiri ChikaByte Digital dan memproduksi karya video AI yang terbit di galeri publik Kling AI."]},
profesional:{title:"Biografi Profesional",text:["Prima Raga Anyani bekerja di persimpangan administrasi, data, konten, dan kode. Latar pendidikannya dua jalur: D1 Teknologi Informasi di Politeknik Elektronika Negeri Surabaya yang diselesaikan dengan predikat Lulus dengan Pujian, dan S1 Pendidikan Bahasa Inggris di Universitas PGRI Banyuwangi.",
"Pada periode 2022–2024 di SMP Negeri 2 Gambiran ({{gambiranShort}}), ia menjalankan empat peran bersamaan — Admin Tata Usaha, Admin Dapodik, Kaur Kurikulum, dan Guru. Ia mengelola korespondensi dan arsip, memvalidasi serta menyinkronkan data pendidikan, menyusun jadwal dan laporan akademik, sekaligus mengajar Bahasa Inggris dan Informatika. Pada 2023 ia meraih Peringkat Pertama Pelatihan Pengajaran Informatika Guru SMP Jawa Timur dari BBGP Jawa Timur.",
"Jalur kreatifnya berkembang lewat projek P5 bertema digital marketing yang ia rancang dan kelola, lalu berlanjut ke peran Digital Marketing & Sales Support di Indomobil / Nissan Banyuwangi ({{nissan}}): menyusun content pillar, memproduksi Reels dan TikTok, menulis copy produk, dan merekap data prospek. Di ranah video AI, delapan karyanya terbit di galeri publik Kling AI.",
"Sejak 2022 ia juga menjalankan ChikaByte Digital, membangun aplikasi web dan Android untuk sekolah dan usaha kecil, termasuk rapor digital, presensi, dan utilitas desktop Raga PC Care. Ia bekerja dengan PHP, Laravel, CodeIgniter, React, MySQL, PostgreSQL, serta alur kerja agen AI dari Google, OpenAI, dan Anthropic. Karyanya dapat dilihat di {{site}}."]},
panjang:{title:"Biografi Panjang",text:["Sistem pertama yang ia bangun untuk pengguna nyata adalah katalog perpustakaan sekolah kejuruan tempat ia belajar. Sederhana, tetapi dipakai setiap hari — dan itu mengubah definisi kata selesai baginya.",
"Prima Raga Anyani menyelesaikan D1 Teknologi Informasi di Politeknik Elektronika Negeri Surabaya dengan predikat Lulus dengan Pujian. Setelah itu jalurnya memutar: bekerja sebagai staf administrasi di Kecamatan Gondang, Mojokerto, mengurus surat-menyurat dan berkas pelayanan, lalu kembali kuliah mengambil S1 Pendidikan Bahasa Inggris di Universitas PGRI Banyuwangi.",
"Periode 2022–2024 di SMP Negeri 2 Gambiran ({{gambiranShort}}) menjadi pelatihan sistem yang paling efektif. Ia menjalankan empat peran sekaligus: Admin Tata Usaha, Admin Dapodik, Kaur Kurikulum, dan Guru. Dari posisi itu ia melihat persis di mana hambatan berada — nilai yang diketik ulang di tiga berkas, presensi yang direkap tangan, dan laporan yang disusun menjelang tenggat. Maka ia membangun rapor digital dan presensi digital, lalu melatih rekan guru memakainya.",
"Di sekolah yang sama ia merancang dan mengelola projek P5 bertema digital marketing: riset audiens, konsep konten, produksi poster dan video pendek, publikasi, sampai gelar karya dengan rubrik asesmen yang terhubung ke dimensi profil pelajar Pancasila. Pada 2023 ia meraih Peringkat Pertama Pelatihan Pengajaran Informatika Guru SMP Jawa Timur dari BBGP Jawa Timur.",
"Peran Digital Marketing & Sales Support di Indomobil / Nissan Banyuwangi ({{nissan}}) menariknya ke arah berbeda. Pembacanya bukan lagi guru dengan tenggat, melainkan calon pembeli yang sedang menimbang keputusan besar. Ia menyusun content pillar, memproduksi Reels dan TikTok dengan CapCut, Canva, dan perangkat Adobe, menulis copy yang menerjemahkan spesifikasi kendaraan, serta merekap data prospek untuk tim sales. Keterampilan dasarnya tetap sama: cari tahu apa yang perlu diketahui seseorang, buang sisanya, buat langkah berikutnya jelas.",
"Di ranah produksi video AI, ia bekerja dengan Seedance 1.5 Pro, Kling AI 3.0, Higgsfield, dan Google Flow — menyusun prompt terstruktur untuk rasio 9:16, menjaga konsistensi karakter dan kontinuitas antar shot, lalu memeriksa gerak sebelum masuk post-production. Delapan karyanya terbit di galeri publik Kling AI, dengan karya terpopuler mencapai 279 likes.",
"Sejak 2022 ia menjalankan usaha mandiri ChikaByte Digital, membangun aplikasi web dan Android untuk sekolah dan usaha kecil. Salah satu pekerjaannya adalah Raga PC Care v5.1 — utilitas Windows berbasis PowerShell, WPF/XAML, dan peluncur C#, dikembangkan dengan pemisahan tegas antara penulisan kode, kompilasi di lingkungan ber-compiler, dan status pengujian yang dicatat apa adanya.",
"Cara ia memakai AI mengikuti disiplin yang sama. Ia mengorkestrasi Gemini, ChatGPT, dan Claude dengan standar prompt dan dokumen handoff lintas model, memakai Antigravity, Codex, dan Claude Code untuk pekerjaan teknis, serta membedakan kapan sebuah alat cukup diajak berdiskusi dan kapan pekerjaan harus dijalankan di shell atau CI runner. Baginya, keluaran model belum teruji hanya karena terlihat benar.",
"Karya dan profil lengkapnya tersedia di {{site}}. Prinsip kerjanya muat dalam satu kalimat: teknologi seharusnya menghapus pekerjaan repetitif seseorang, bukan menjadi pekerjaan baru."]}}
};

var toastEl=q("#toast"),toastText=q("#toastText"),tt=null;
function toast(m,t){toastEl.className="toast show"+(t?" "+t:"");q(".ti",toastEl).textContent=t==="err"?"✕":t==="info"?"i":"✓";toastText.textContent=m;clearTimeout(tt);tt=setTimeout(function(){toastEl.classList.remove("show")},3400)}
function copy(text,msg){var ok=function(){toast(msg||"Tersalin ke clipboard.")};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(ok).catch(fb)}else fb();
 function fb(){try{var ta=document.createElement("textarea");ta.value=text;ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);ta.select();document.execCommand("copy");document.body.removeChild(ta);ok()}catch(e){toast("Browser menolak akses clipboard.","err")}}}

var mq=["Administrasi & Data","Dapodik","SAP MM","Power Query","Digital Marketing","AI Video","Kling AI","Seedance","Google Flow","Copywriting","Live Streaming","PHP","Laravel","React","MySQL","Antigravity","Claude Code","Codex","NotebookLM","Project Management"];
q("#mqTrack").innerHTML=(function(){var one=mq.map(function(t){return '<span>'+esc(t)+' <em>·</em></span>'}).join("");return one+one})();
q("#highlights").innerHTML=D.highlights.map(function(h){return '<div class="hl"><div class="n"'+(h.href?'':' data-count="'+h.n+'" data-dec="'+(h.dec||0)+'"')+' >'+(h.href?"SHOWREEL":"0") +'</div><h4>'+esc(h.h)+'</h4><p>'+esc(h.p)+'</p>'+(h.href?'<a class="showreel-open" href="https://drive.google.com/drive/folders/1x68ONYv7hH99ZaLCRIcv9daSBlTGXr8O" target="_blank" rel="noopener noreferrer">LIHAT SHOWREEL ↗</a>':"")+'</div>'}).join("");
q("#aboutLead").innerHTML=D.about.map(function(p){return "<p>"+T(p)+"</p>"}).join("");
q("#coreChips").innerHTML=D.core.map(function(s){return '<span class="chip">'+esc(s)+'</span>'}).join("");
q("#availList").innerHTML=D.avail.map(function(s){return "<li>"+esc(s)+"</li>"}).join("");
q("#quickFacts").innerHTML=D.quick.map(function(r){return "<dt>"+esc(r[0])+"</dt><dd>"+esc(r[1])+"</dd>"}).join("");
q("#expCount").textContent=("0"+D.experience.length).slice(-2);

q("#expList").innerHTML=D.experience.map(function(e,i){
 var inner=e.lead?'<p class="exp-lead">'+esc(e.lead)+'</p>':"";
 if(e.groups){inner+=e.groups.map(function(g){return '<div class="subhead">'+esc(g.title)+'</div><ul class="bullets">'+g.points.map(function(p){return "<li>"+esc(p)+"</li>"}).join("")+"</ul>"}).join("")}
 else{inner+='<ul class="bullets">'+e.points.map(function(p){return "<li>"+esc(p)+"</li>"}).join("")+"</ul>"}
 inner+='<div class="exp-tags">'+e.tags.map(function(t){return "<span>"+esc(t)+"</span>"}).join("")+"</div>";
 return '<article class="exp-item'+(i===0?" open":"")+'"><button class="exp-head" type="button" aria-expanded="'+(i===0)+'"><span class="exp-date">'+esc(e.date)+'<em>'+esc(e.tag)+'</em></span><span class="exp-title"><h3>'+esc(e.role)+'</h3><p>'+esc(e.org)+'</p></span><span class="exp-sign" aria-hidden="true"></span></button><div class="exp-body"><div class="exp-inner">'+inner+'</div></div></article>';
}).join("");
function setExp(it,open){var b=q(".exp-body",it);it.classList.toggle("open",open);q(".exp-head",it).setAttribute("aria-expanded",String(open));if(open){b.style.maxHeight=b.scrollHeight+"px"}else{b.style.maxHeight=b.scrollHeight+"px";requestAnimationFrame(function(){b.style.maxHeight="0px"})}}
qa(".exp-item").forEach(function(it){var b=q(".exp-body",it);if(it.classList.contains("open"))b.style.maxHeight="none";
 q(".exp-head",it).addEventListener("click",function(){setExp(it,!it.classList.contains("open"));syncExp()});
 b.addEventListener("transitionend",function(ev){if(ev.propertyName==="max-height"&&it.classList.contains("open"))b.style.maxHeight="none"})});
var expToggle=q("#expToggle");
function syncExp(){var a=qa(".exp-item"),o=a.filter(function(i){return i.classList.contains("open")}).length;expToggle.textContent=o===a.length?"Tutup semua":"Buka semua"}
expToggle.addEventListener("click",function(){var a=qa(".exp-item"),o=a.filter(function(i){return i.classList.contains("open")}).length,t=o!==a.length;a.forEach(function(i){setExp(i,t)});syncExp()});
syncExp();
window.addEventListener("resize",function(){qa(".exp-item.open .exp-body").forEach(function(b){b.style.maxHeight="none"})});

var pCats=["Semua","Sistem Sekolah","Mobile Apps","Web & PWA","AI & Kreatif","Desktop & Tooling","Web Personal"],pState="Semua";
q("#projFilters").innerHTML=pCats.map(function(c,i){return '<button class="f'+(i===0?" on":"")+'" type="button" data-pcat="'+esc(c)+'">'+esc(c)+'</button>'}).join("")+'<span class="f-count" id="projCount"></span>';
q("#projGrid").innerHTML=D.projects.map(function(p,i){
 var open=p.href?'<a class="pcard pcard-link'+(p.wide?" wide":"")+'" href="'+esc(p.href)+'" data-tags="'+esc(p.tags.join("|"))+'" target="_self">':'<button class="pcard'+(p.wide?" wide":"")+'" type="button" data-p="'+i+'" data-tags="'+esc(p.tags.join("|"))+'">';var close=p.href?"</a>":"</button>";return open+'<span class="idx" aria-hidden="true">'+("0"+(i+1)).slice(-2)+'</span><span class="pmeta">'+esc(T(p.year))+' · '+esc(T(p.meta))+'</span><h3>'+esc(T(p.title))+'</h3><p>'+esc(p.short)+'</p><span class="ptags">'+p.tags.map(function(t){return "<span>"+esc(t)+"</span>"}).join("")+'</span><span class="pfoot">'+(p.href?"Buka showcase":"Lihat detail")+' <span class="arrow">↗</span></span>'+close;
}).join("");
function filterProj(){var n=0;qa(".pcard").forEach(function(c){var ok=pState==="Semua"||c.getAttribute("data-tags").split("|").indexOf(pState)>-1;c.style.display=ok?"":"none";if(ok)n++});q("#projCount").textContent=n+" proyek ditampilkan"}
q("#projFilters").addEventListener("click",function(e){var b=e.target.closest("[data-pcat]");if(!b)return;pState=b.getAttribute("data-pcat");qa("[data-pcat]").forEach(function(x){x.classList.toggle("on",x===b)});filterProj()});
filterProj();

var drawer=q("#drawer"),dBody=q("#dBody"),dIdx=0,lastFocus=null;
function renderDrawer(i){dIdx=(i+D.projects.length)%D.projects.length;var p=D.projects[dIdx];
 q("#dCount").textContent=("0"+(dIdx+1)).slice(-2)+" / "+("0"+D.projects.length).slice(-2);
 dBody.innerHTML='<h3 id="dTitle">'+esc(T(p.title))+'</h3><div class="dmeta">'+esc(T(p.year))+' · '+esc(T(p.meta))+'</div><div class="ptags">'+p.tags.map(function(t){return "<span>"+esc(t)+"</span>"}).join("")+'</div><div class="dsec"><h4>Latar Belakang</h4><p>'+esc(p.background)+'</p></div><div class="dsec"><h4>Yang Saya Kerjakan</h4><ul class="dlist">'+p.work.map(function(w){return "<li>"+esc(w)+"</li>"}).join("")+'</ul></div><div class="dsec"><h4>Teknologi & Keterampilan</h4><div class="chips">'+p.stack.map(function(s){return '<span class="chip">'+esc(s)+'</span>'}).join("")+'</div></div><div class="dsec impact"><h4>Hasil</h4><p>'+esc(p.impact)+'</p></div>';
 dBody.scrollTop=0}
function openDrawer(i){lastFocus=document.activeElement;renderDrawer(i);drawer.classList.add("open");drawer.setAttribute("aria-hidden","false");document.body.classList.add("locked");setTimeout(function(){q("#dClose").focus()},60)}
function closeDrawer(){drawer.classList.remove("open");drawer.setAttribute("aria-hidden","true");if(!q("#pdfModal").classList.contains("open"))document.body.classList.remove("locked");if(lastFocus&&lastFocus.focus)lastFocus.focus()}
q("#projGrid").addEventListener("click",function(e){var c=e.target.closest("[data-p]");if(c)openDrawer(parseInt(c.getAttribute("data-p"),10))});
qa("[data-close-drawer]").forEach(function(b){b.addEventListener("click",closeDrawer)});
q("#dPrev").addEventListener("click",function(){renderDrawer(dIdx-1)});
q("#dNext").addEventListener("click",function(){renderDrawer(dIdx+1)});

var LV={Mahir:92,Terampil:74,Eksploratif:48};
var sCats=["Semua"].concat(Object.keys(D.skills)),sState={q:"",cat:"Semua"};
q("#skillFilters").innerHTML=sCats.map(function(c,i){return '<button class="f'+(i===0?" on":"")+'" type="button" data-scat="'+esc(c)+'">'+esc(c)+'</button>'}).join("");
var skillDescriptions={
 "Administrasi & Data":"Pengelolaan dokumen, tata usaha, data pendidikan, spreadsheet, validasi, dan pelaporan.",
 "ERP, Pengadaan & Inventory":"Alur pengadaan, pencatatan persediaan, administrasi vendor, dan pemantauan transaksi.",
 "Digital Marketing & Kreatif":"Strategi konten, komunikasi produk, copywriting, desain, video pendek, dan dukungan kampanye.",
 "AI Video & Multimodal":"Perancangan prompt, produksi visual, konsistensi karakter, penyuntingan, dan quality control.",
 "AI Ecosystems & Agentic":"Riset, produktivitas, coding assistant, otomasi, dokumentasi, dan kolaborasi lintas model.",
 "Web Development & Database":"Pengembangan aplikasi, antarmuka, API, basis data, deployment, dan pemeliharaan.",
 "Pengajaran & Instructional Design":"Perencanaan pembelajaran, penyusunan materi, asesmen, fasilitasi, dan pendampingan pengguna.",
 "Project Management":"Analisis kebutuhan, perencanaan, koordinasi stakeholder, pengendalian progres, pengujian, dan serah terima."
};
function renderSkills(){var t=sState.q.toLowerCase(),html="",index=0;
 Object.keys(D.skills).forEach(function(cat){
  if(sState.cat!=="Semua"&&sState.cat!==cat)return;
  var allRows=D.skills[cat],rows=allRows.filter(function(r){return !t||r.join(" ").toLowerCase().indexOf(t)>-1});
  if(!rows.length)return;
  index++;
  var preview=rows.slice(0,3).map(function(r){return '<span class="skill-preview">'+esc(r[0])+'</span>'}).join("");
  var items=rows.map(function(r){var w=LV[r[1]]||70;
   return '<article class="srow"><span class="name">'+esc(r[0])+'</span><span class="meter"><span class="track"><i data-w="'+w+'" style="--pw:'+w+'%"></i></span><small>'+esc(r[1])+'</small></span><span class="ev">'+esc(r[2])+'</span></article>'}).join("");
  html+='<details class="skill-card"'+(t?' open':'')+'><summary><span class="skill-card-top"><span class="skill-card-index">'+("0"+index).slice(-2)+'</span><span class="skill-card-title"><strong>'+esc(cat)+'</strong><small>'+esc(skillDescriptions[cat]||"Kompetensi dan penerapan profesional.")+'</small></span><span class="skill-card-count">'+rows.length+' / '+allRows.length+' kompetensi</span><span class="skill-card-chevron" aria-hidden="true">＋</span></span><span class="skill-card-preview">'+preview+'</span></summary><div class="skill-card-body">'+items+'</div></details>'});
 q("#skillList").innerHTML=html||'<div class="empty">Tidak ada kompetensi yang cocok. Coba kata kunci atau kategori lain.</div>';
 requestAnimationFrame(function(){qa("#skillList .track i").forEach(function(b){b.style.width=b.getAttribute("data-w")+"%"})})}
q("#skillSearch").addEventListener("input",function(e){sState.q=e.target.value.trim();renderSkills()});
q("#skillFilters").addEventListener("click",function(e){var b=e.target.closest("[data-scat]");if(!b)return;sState.cat=b.getAttribute("data-scat");qa("[data-scat]").forEach(function(x){x.classList.toggle("on",x===b)});renderSkills()});
renderSkills();
q("#aiMatrix").innerHTML='<thead><tr><th>Kategori</th><th>Google / Gemini</th><th>OpenAI / ChatGPT</th><th>Anthropic / Claude</th><th>Output Kerja</th></tr></thead><tbody>'+D.matrix.map(function(r){return "<tr>"+r.map(function(c){return "<td>"+esc(c)+"</td>"}).join("")+"</tr>"}).join("")+"</tbody>";
q("#toolsGrid").innerHTML=D.tools.map(function(t){return '<div class="toolcard"><h4>'+esc(t.h)+'</h4><p'+(t.mono?' class="mono"':'')+'>'+esc(t.p).replace(/\n/g,"<br>")+'</p></div>'}).join("");
q("#flowGrid").innerHTML=D.flows.map(function(f){return '<div class="flow"><h4>'+esc(f.h)+'</h4><div class="steps">'+f.steps.map(function(s,i){return (i?'<i>→</i>':'')+'<span>'+esc(s)+'</span>'}).join("")+'</div><p>'+esc(f.p)+'</p></div>'}).join("");
q("#pmGrid").innerHTML=D.pm.map(function(p){return "<div>"+esc(p)+"</div>"}).join("");
q("#verifyList").innerHTML=D.verify.map(function(v){return "<li>"+esc(v)+"</li>"}).join("");

var TL={karier:"Karier",pendidikan:"Pendidikan",proyek:"Proyek",pencapaian:"Pencapaian"};
var tlC=[["semua","Semua"],["karier","Karier"],["pendidikan","Pendidikan"],["proyek","Proyek"],["pencapaian","Pencapaian"]];
q("#tlFilters").innerHTML=tlC.map(function(c,i){return '<button class="f'+(i===0?" on":"")+'" type="button" data-tcat="'+c[0]+'">'+esc(c[1])+'</button>'}).join("");
q("#tlList").innerHTML=D.timeline.map(function(t){return '<div class="tl-item" data-cat="'+t.c+'"><div class="tl-date">'+esc(t.d)+'</div><div class="tl-text">'+md(t.t)+'<span class="tl-tag">'+esc(TL[t.c])+'</span></div></div>'}).join("");
q("#tlFilters").addEventListener("click",function(e){var b=e.target.closest("[data-tcat]");if(!b)return;var k=b.getAttribute("data-tcat");qa("[data-tcat]").forEach(function(x){x.classList.toggle("on",x===b)});qa("#tlList .tl-item").forEach(function(it){it.style.display=(k==="semua"||it.getAttribute("data-cat")===k)?"":"none"})});
q("#eduGrid").innerHTML=D.edu.map(function(e){return '<div class="edu"><div class="yr">'+esc(e.yr)+'</div><h4>'+esc(e.school)+'</h4><div class="deg">'+esc(e.deg)+'</div>'+(e.meta?'<div class="meta">'+esc(e.meta)+'</div>':'')+'</div>'}).join("");
q("#certBox").innerHTML='<div><h4>'+esc(D.cert.name)+'</h4><p>'+esc(D.cert.org)+' · '+esc(D.cert.date)+'</p><div class="no">'+esc(D.cert.no)+'</div></div><span class="rank">'+esc(D.cert.rank)+'</span>';
q("#orgList").innerHTML=D.orgs.map(function(o){return "<div><b style='font-weight:500'>"+esc(o[0])+"</b><span>"+esc(o[1])+"</span></div>"}).join("");
q("#pubList").innerHTML=D.pubs.map(function(p,i){return '<div class="pub"><span class="pn">'+("0"+(i+1)).slice(-2)+'</span><span><h4>'+esc(p.t)+'</h4><p>'+esc(p.d)+'</p></span><span class="go">'+esc(p.k)+'</span></div>'}).join("");

var bKeys=["singkat","profesional","panjang"],bKey="singkat";
q("#bioTabs").innerHTML=bKeys.map(function(k,i){return '<button class="f'+(i===0?" on":"")+'" type="button" role="tab" aria-selected="'+(i===0)+'" data-bio="'+k+'">'+esc(D.bios[k].title.replace("Biografi ",""))+'</button>'}).join("");
function bioText(){return T(D.bios[bKey].text.join("\n\n"))}
function renderBio(){var b=D.bios[bKey];q("#bioTitle").textContent=b.title;q("#bioWc").textContent="± "+wc(bioText())+" kata";
 var el=q("#bioBody");el.innerHTML=b.text.map(function(p){return "<p>"+md(T(p))+"</p>"}).join("");el.classList.remove("bio-fade");void el.offsetWidth;el.classList.add("bio-fade")}
q("#bioTabs").addEventListener("click",function(e){var b=e.target.closest("[data-bio]");if(!b)return;bKey=b.getAttribute("data-bio");qa("[data-bio]").forEach(function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-selected",String(on))});renderBio()});
renderBio();
q("#bioCopy").addEventListener("click",function(){copy(D.bios[bKey].title+"\n\n"+plain(bioText()),"Biografi tersalin.")});
q("#bioTxt").addEventListener("click",function(){var b=D.bios[bKey];
 var c=b.title.toUpperCase()+"\n"+CFG.name+" — "+CFG.role+"\n\n"+plain(bioText())+"\n\nWhatsApp: "+CFG.wa+"\nEmail: "+CFG.email+"\nPortfolio: "+CFG.site+"\n";
 var url=URL.createObjectURL(new Blob([c],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download="Biografi-Prima-Raga-Anyani-"+bKey+".txt";document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(url)},1500);toast("Biografi diunduh sebagai teks.")});
q("#shareBtn").addEventListener("click",function(){if(navigator.share){navigator.share({title:CFG.name,text:CFG.tagline,url:location.href}).catch(function(){})}else copy(location.href,"Tautan profil tersalin.")});
q("#copyLink").addEventListener("click",function(){copy(location.href,"Tautan halaman tersalin.")});

var pdfModal=q("#pdfModal"),pdfReturnFocus=null;
function openPdf(){pdfReturnFocus=document.activeElement;pdfModal.classList.add("open");pdfModal.setAttribute("aria-hidden","false");document.body.classList.add("locked");setTimeout(function(){q('[data-pdf="gelap"]').focus()},60)}
function closePdf(){pdfModal.classList.remove("open");pdfModal.setAttribute("aria-hidden","true");if(!drawer.classList.contains("open"))document.body.classList.remove("locked");if(pdfReturnFocus&&pdfReturnFocus.focus){pdfReturnFocus.focus();pdfReturnFocus=null}}
qa("[data-open-pdf]").forEach(function(b){b.addEventListener("click",openPdf)});
qa("[data-close-pdf]").forEach(function(b){b.addEventListener("click",closePdf)});
var burger=q("#burger"),navLinks=q("#navLinks");
function closeMenu(){navLinks.classList.remove("open");burger.classList.remove("on");burger.setAttribute("aria-expanded","false");burger.setAttribute("aria-label","Buka menu")}
burger.addEventListener("click",function(){var o=navLinks.classList.toggle("open");burger.classList.toggle("on",o);burger.setAttribute("aria-expanded",String(o));burger.setAttribute("aria-label",o?"Tutup menu":"Buka menu")});
navLinks.addEventListener("click",function(e){if(e.target.closest("a"))closeMenu()});
document.addEventListener("keydown",function(e){
 if(e.key==="Escape"){if(drawer.classList.contains("open"))closeDrawer();else if(pdfModal.classList.contains("open"))closePdf();else closeMenu()}
 if(e.key==="Tab"){
  var dlg=drawer.classList.contains("open")?drawer:(pdfModal.classList.contains("open")?pdfModal:null);
  if(dlg){var focusables=qa('button:not([disabled]),a[href],input:not([disabled]),[tabindex]:not([tabindex="-1"])',dlg).filter(function(el){return el.offsetWidth||el.offsetHeight||el.getClientRects().length});
   if(focusables.length){var first=focusables[0],last=focusables[focusables.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}}
 if(drawer.classList.contains("open")){if(e.key==="ArrowLeft")renderDrawer(dIdx-1);if(e.key==="ArrowRight")renderDrawer(dIdx+1)}});
var navMap={};qa("[data-nav]").forEach(function(a){navMap[a.getAttribute("data-nav")]=a});
var spy=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){qa("[data-nav]").forEach(function(a){a.classList.remove("on")});var l=navMap[e.target.id];if(l)l.classList.add("on")}})},{rootMargin:"-42% 0px -54% 0px"});
["tentang","pengalaman","proyek","case-studies","product-lab","mini-game","keunikan","keahlian","metodologi","perjalanan","biografi","kontak"].forEach(function(id){var el=document.getElementById(id);if(el)spy.observe(el)});
function countUp(el){var t=parseFloat(el.getAttribute("data-count")),d=parseInt(el.getAttribute("data-dec"),10)||0;
 if(reduce){el.textContent=t.toFixed(d).replace(".",",");return}
 var s=performance.now();(function step(now){var p=Math.min(1,(now-s)/1200),e=1-Math.pow(1-p,3);el.textContent=(t*e).toFixed(d).replace(".",",");if(p<1)requestAnimationFrame(step)})(s)}
var rev=new IntersectionObserver(function(en){en.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add("in");qa("[data-count]",e.target).forEach(countUp);rev.unobserve(e.target)})},{threshold:.1,rootMargin:"0px 0px -5% 0px"});
qa(".rv").forEach(function(el,i){el.style.setProperty("--d",(i%4)*70+"ms");rev.observe(el)});
var heroName=q("#heroName"),prog=q("#progress"),toTop=q("#toTop"),tick=false;
function onScroll(){if(tick)return;tick=true;requestAnimationFrame(function(){var y=window.pageYOffset,m=document.documentElement.scrollHeight-window.innerHeight;
 prog.style.width=(m>0?(y/m)*100:0)+"%";toTop.classList.toggle("show",y>720);
 if(!reduce&&y<window.innerHeight*1.25){heroName.style.transform="translateY("+(y*.11)+"px)";heroName.style.opacity=String(Math.max(0,1-y/(window.innerHeight*.98)))}
 tick=false})}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
toTop.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduce?"auto":"smooth"})});

function safe(s){return plain(T(s)).replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/[\u2013\u2014]/g,"-").replace(/\u2192/g,"->").replace(/\u00D7/g,"x").replace(/\u00B1/g,"+/-").replace(/[^\x20-\x7E\xA0-\xFF\n]/g,"")}
function rgb(h){var n=parseInt(h.slice(1),16);return [(n>>16)&255,(n>>8)&255,n&255]}
function buildPdf(mode){
 var dark=mode==="gelap";
 var C=dark?{bg:"#000000",pri:"#FFFFFF",sec:"#B6B6BD",mut:"#8C8C94",acc:"#C7F52D",line:"#33333A"}:{bg:"#FFFFFF",pri:"#0A0A0A",sec:"#3C3C44",mut:"#6A6A73",acc:"#2812E8",line:"#D8D8DE"};
 var doc=new window.jspdf.jsPDF({unit:"mm",format:"a4",compress:true});
 var M=16,W=178,TOP=26,END=277,y=TOP;
 function font(f,s,z,c){doc.setFont(f,s);doc.setFontSize(z);var v=rgb(c);doc.setTextColor(v[0],v[1],v[2])}
 function rule(yy,w,c){var v=rgb(c||C.line);doc.setDrawColor(v[0],v[1],v[2]);doc.setLineWidth(.2);doc.line(M,yy,M+(w||W),yy)}
 function paint(){var b=rgb(C.bg);doc.setFillColor(b[0],b[1],b[2]);doc.rect(0,0,210,297,"F");
  font("courier","normal",7.5,C.mut);doc.setCharSpace(.4);doc.text(safe(CFG.name.toUpperCase()),M,12);
  doc.text(dark?"CURRICULUM VITAE":"CURRICULUM VITAE - EDISI CETAK",194,12,{align:"right"});doc.setCharSpace(0);rule(16)}
 function np(){doc.addPage();paint();y=TOP}
 function need(h){if(y+h>END)np()}
 function para(t,o){o=o||{};var z=o.size||9.5,lh=o.lh||4.7,ind=o.indent||0,g=o.gap===undefined?2.6:o.gap;
  font(o.font||"helvetica",o.style||"normal",z,o.color||C.sec);
  var L=doc.splitTextToSize(safe(t),W-ind);
  for(var i=0;i<L.length;i++){need(lh);doc.text(L[i],M+ind,y);y+=lh}y+=g}
 function head(n,t){need(18);y+=3;font("courier","normal",8,C.acc);doc.setCharSpace(.5);doc.text(safe((n?n+" - ":"")+t.toUpperCase()),M,y);doc.setCharSpace(0);y+=2.6;rule(y);y+=6}
 function sub(t){need(10);y+=1.5;font("courier","normal",7.5,C.acc);doc.setCharSpace(.3);doc.text(safe(t.toUpperCase()),M,y);doc.setCharSpace(0);y+=4.6}
 function bul(arr,ind){ind=ind||0;arr.forEach(function(b){font("helvetica","normal",9,C.sec);var L=doc.splitTextToSize(safe(b),W-ind-5);need(L.length*4.4+1.4);
  font("helvetica","normal",9,C.mut);doc.text("-",M+ind,y);font("helvetica","normal",9,C.sec);L.forEach(function(l,i){doc.text(l,M+ind+5,y+i*4.4)});y+=L.length*4.4+1.4});y+=2}
 function pairs(arr){arr.forEach(function(p){font("helvetica","normal",9,C.sec);var L=doc.splitTextToSize(safe(p[1]),W-42);need(Math.max(4.6,L.length*4.4)+1.6);
  font("courier","normal",7.5,C.mut);doc.setCharSpace(.3);doc.text(safe(p[0].toUpperCase()),M,y);doc.setCharSpace(0);
  font("helvetica","normal",9,C.sec);L.forEach(function(l,i){doc.text(l,M+42,y+i*4.4)});y+=Math.max(4.6,L.length*4.4)+1.6});y+=2}

 paint();y=56;
 font("helvetica","bold",32,C.pri);doc.text("PRIMA",M,y);y+=13;doc.text("RAGA ANYANI",M,y);y+=8;
 font("courier","normal",8,C.mut);doc.setCharSpace(.5);doc.text(safe("BANYUWANGI, JAWA TIMUR"),M,y);doc.setCharSpace(0);y+=8;
 var a=rgb(C.acc);doc.setDrawColor(a[0],a[1],a[2]);doc.setLineWidth(.7);doc.line(M,y,M+20,y);y+=9;
 para(CFG.role,{size:11.5,color:C.pri,style:"bold",lh:5.4,gap:5});
 para('"'+CFG.tagline+'"',{size:12,font:"times",style:"italic",color:C.sec,lh:5.8,gap:7});
 head("","Profil");para(D.summary,{lh:4.9,gap:5});
 head("","Kontak");pairs([["WhatsApp",CFG.wa],["Email",CFG.email],["Portfolio",CFG.site],["Lokasi",CFG.loc]]);
 head("","Core Competencies");para(D.core.join(" - "),{size:9,gap:4});
 head("","Sorotan");bul(D.highlights.map(function(h){return h.h+" - "+h.p}));
 head("","Bahasa");pairs([["Indonesia","Penutur asli"],["Inggris","Profesional, lisan dan tulisan"],["Jepang","Dasar"]]);

 np();head("01","Pengalaman Profesional");
 D.experience.forEach(function(e){
  need(26);font("courier","normal",8,C.mut);doc.setCharSpace(.3);doc.text(safe(e.date.toUpperCase()+"  |  "+e.tag.toUpperCase()),M,y);doc.setCharSpace(0);y+=4.8;
  para(e.role,{size:11,color:C.pri,style:"bold",lh:5,gap:1});
  para(e.org,{size:9.5,color:C.sec,lh:4.4,gap:2});
  if(e.lead)para(e.lead,{size:9.5,gap:2.5});
  if(e.groups){e.groups.forEach(function(g){sub(g.title);bul(g.points)})}else{bul(e.points)}
  y+=2});

 np();head("02","Proyek Terpilih");
 D.projects.forEach(function(p){
  need(34);para(p.title,{size:12,color:C.pri,style:"bold",lh:5.4,gap:1});
  para(T(p.year)+" - "+T(p.meta),{size:8.5,font:"courier",color:C.acc,lh:4.2,gap:2.6});
  para(p.background,{size:9.5,gap:2});sub("Yang dikerjakan");bul(p.work);
  para("Teknologi: "+p.stack.join(", "),{size:9,gap:2});
  if(p.href)para("Live project: "+CFG.siteUrl.replace(/\/$/,"")+"/"+p.href.replace(/^\.\//,""),{size:8.2,color:C.acc,gap:2});
  para("Hasil: "+p.impact,{size:9.5,color:C.pri,gap:5});rule(y-2,60);y+=3});

 np();head("03","Keahlian Profesional");
 para("Level: Mahir - dipakai lintas proyek bertahun-tahun | Terampil - dipakai aktif dalam alur kerja | Eksploratif - dipetakan dan diuji pada skala eksperimen.",{size:8.5,color:C.mut,gap:4});
 Object.keys(D.skills).forEach(function(cat){
  need(16);para(cat,{size:10,color:C.acc,style:"bold",lh:5,gap:2.4});
  D.skills[cat].forEach(function(r){
   font("helvetica","bold",8.6,C.pri);var nm=doc.splitTextToSize(safe(r[0]),62);
   font("helvetica","normal",8.4,C.mut);var ev=doc.splitTextToSize(safe(r[2]),W-96);
   var h=Math.max(nm.length*4.1,ev.length*4.1,4.6);need(h+1.7);
   font("helvetica","bold",8.6,C.pri);nm.forEach(function(l,i){doc.text(l,M,y+i*4.1)});
   font("courier","normal",7.2,C.acc);doc.text(safe(r[1].toUpperCase()),M+64,y);
   font("helvetica","normal",8.4,C.mut);ev.forEach(function(l,i){doc.text(l,M+96,y+i*4.1)});
   y+=h+1.7});
  y+=4});
 head("","Matriks Ekosistem AI");
 D.matrix.forEach(function(r){need(16);para(r[0],{size:9.5,color:C.pri,style:"bold",lh:4.6,gap:1});
  para("Google: "+r[1]+"  |  OpenAI: "+r[2]+"  |  Anthropic: "+r[3],{size:8.8,gap:1});
  para("Output: "+r[4],{size:8.8,color:C.mut,gap:3.5})});

 np();head("04","Tools & Platform");
 D.tools.forEach(function(t){need(16);para(t.h,{size:10,color:C.acc,style:"bold",lh:5,gap:1.4});para(t.p,{size:9.2,lh:4.6,gap:4})});

 np();head("05","Metodologi Kerja");
 D.flows.forEach(function(f){need(20);para(f.h,{size:10.5,color:C.pri,style:"bold",lh:5,gap:1.4});
  para(f.steps.join("  ->  "),{size:8.8,font:"courier",color:C.acc,lh:4.4,gap:1.6});para(f.p,{size:9.2,gap:4})});
 head("","Project Management & Execution");bul(D.pm);
 head("","Disiplin Verifikasi");bul(D.verify);
 head("","Ketersediaan");bul(D.avail);

 np();head("06","Pendidikan & Sertifikasi");
 D.edu.forEach(function(e){need(16);para(e.school,{size:11,color:C.pri,style:"bold",lh:5.2,gap:.8});para(e.deg,{size:9.5,gap:.8});para(e.yr+(e.meta?" - "+e.meta:""),{size:9,color:C.mut,gap:4})});
 head("","Sertifikasi & Pelatihan");
 para(D.cert.name,{size:10.5,color:C.pri,style:"bold",lh:5,gap:1});
 para(D.cert.org+" - "+D.cert.date,{size:9,gap:1});
 para(D.cert.no,{size:8.5,color:C.mut,gap:1});para(D.cert.rank,{size:9.5,color:C.acc,style:"bold",gap:5});
 head("","Organisasi & Keterlibatan");pairs(D.orgs.map(function(o){return [o[1],o[0]]}));

 np();head("07","Linimasa");
 D.timeline.forEach(function(t){font("helvetica","normal",9,C.sec);var L=doc.splitTextToSize(safe(t.t),W-52);
  var dl=doc.splitTextToSize(safe(t.d),46);need(Math.max(dl.length*3.8,L.length*4.4)+2.6);
  font("courier","normal",8,C.acc);dl.forEach(function(l,i){doc.text(l,M,y+i*3.8)});
  font("helvetica","normal",9,C.sec);L.forEach(function(l,i){doc.text(l,M+52,y+i*4.4)});
  y+=Math.max(dl.length*3.8,L.length*4.4)+2.4;rule(y-1.2);y+=1.8});

 np();head("08","Riset & Publikasi Mandiri");
 D.pubs.forEach(function(p,i){need(16);para(("0"+(i+1)).slice(-2)+"  "+p.t,{size:10.5,color:C.pri,style:"bold",lh:5,gap:1});
  para(p.k,{size:8,font:"courier",color:C.acc,lh:4,gap:1.4});para(p.d,{size:9.5,gap:4})});
 head("09","Biografi");
 D.bios.profesional.text.forEach(function(p){para(p,{lh:4.9,gap:3})});

 var total=doc.getNumberOfPages();
 for(var i=1;i<=total;i++){doc.setPage(i);rule(285);font("courier","normal",7,C.mut);doc.setCharSpace(.4);
  doc.text(safe(CFG.site.toUpperCase()),M,290);doc.text(("0"+i).slice(-2)+" / "+("0"+total).slice(-2),194,290,{align:"right"});doc.setCharSpace(0)}
 doc.save(dark?"CV-Prima-Raga-Anyani-Premium.pdf":"CV-Prima-Raga-Anyani-Cetak.pdf");
 return total;
}
qa("[data-pdf]").forEach(function(btn){btn.addEventListener("click",function(){
 var mode=btn.getAttribute("data-pdf"),orig=btn.innerHTML;btn.disabled=true;
 btn.innerHTML='<span class="spin"></span><span><b>Menyusun dokumen…</b><span class="d">Merender seluruh bagian ke A4.</span></span>';
 setTimeout(function(){try{
  if(!window.jspdf||!window.jspdf.jsPDF)throw new Error("lib");
  var n=buildPdf(mode);toast("CV "+(mode==="gelap"?"Premium":"Terang")+" diunduh — "+n+" halaman.");closePdf();
 }catch(e){toast("Pembuat PDF belum siap. Membuka dialog cetak.","info");closePdf();setTimeout(function(){window.print()},250)}
 finally{btn.disabled=false;btn.innerHTML=orig}},60)})});

var recruiterToggle=q("#recruiterToggle");if(recruiterToggle)recruiterToggle.addEventListener("click",function(){var active=document.body.classList.toggle("recruiter-mode");recruiterToggle.setAttribute("aria-pressed",String(active));recruiterToggle.textContent=active?"Recruiter mode: ON":"Recruiter mode";q("#recruiterBanner").textContent=active?"RECRUITER VIEW · PROFIL, PENGALAMAN, KOMPETENSI, DAN KONTAK DIPRIORITASKAN":"RECRUITER VIEW";});
var labData=[{id:"001",name:"Aditya Pratama",kelas:"VIII A",nisn:"0098123456",status:"valid"},{id:"002",name:"Nadia Putri",kelas:"VIII A",nisn:"—",status:"missing"},{id:"003",name:"Rizky Ramadhan",kelas:"VIII B",nisn:"0098123477",status:"valid"},{id:"004",name:"Rizky Ramadhan",kelas:"VIII B",nisn:"0098123477",status:"duplicate"},{id:"005",name:"Salma Azzahra",kelas:"VIII C",nisn:"0098123499",status:"valid"}];
function renderLab(filter){var rows=labData.filter(function(x){return filter==="all"||x.status===filter});q("#labRows").innerHTML=rows.map(function(x){var label=x.status==="valid"?"VALID":x.status==="missing"?"MISSING":"DUPLICATE";return "<tr><td>"+x.id+"</td><td>"+x.name+"</td><td>"+x.kelas+"</td><td>"+x.nisn+"</td><td><span class='lab-status "+(x.status==="valid"?"ok":"warn")+"'>"+label+"</span></td></tr>"}).join("");q("#labTotal").textContent=rows.length;q("#labIssues").textContent=rows.filter(function(x){return x.status!=="valid"}).length;q("#labValid").textContent=rows.filter(function(x){return x.status==="valid"}).length;q("#labDesc").textContent=filter==="all"?"Menampilkan seluruh data simulasi sebelum proses validasi.":filter==="valid"?"Hanya record yang lolos pemeriksaan kelengkapan dan keunikan.":filter==="missing"?"Record dengan kolom NISN kosong perlu diperiksa terhadap dokumen sumber.":"Record yang terindikasi duplikat perlu dicocokkan sebelum diperbaiki."}
qa("[data-lab]").forEach(function(b){b.addEventListener("click",function(){qa("[data-lab]").forEach(function(x){x.setAttribute("aria-pressed",String(x===b))});renderLab(b.getAttribute("data-lab"))})});var labReset=q("#labReset");if(labReset)labReset.addEventListener("click",function(){qa("[data-lab]").forEach(function(x){x.setAttribute("aria-pressed",String(x.getAttribute("data-lab")==="all"))});renderLab("all")});

/* Prima Assist: local intent matching + portfolio-grounded answers. No external AI or fabricated claims. */
var af=q("#assistFab"),ap=q("#assistPanel"),ac=q("#assistClose"),assistForm=q("#assistForm"),assistInput=q("#assistInput");
function toggleAssist(open){ap.classList.toggle("open",open);af.setAttribute("aria-expanded",String(open));if(open){setTimeout(function(){assistInput.focus()},40)}else af.focus()}
af.addEventListener("click",function(){toggleAssist(!ap.classList.contains("open"))});ac.addEventListener("click",function(){toggleAssist(false)});
var assistTopics={
 skills:{keys:["skill","skills","keahlian","teknologi","tools","bahasa pemrograman","framework","database","excel","dapodik","sap"],answer:"Kompetensi dikelompokkan dalam delapan area: Administrasi & Data; ERP, Pengadaan & Inventory; Digital Marketing & Kreatif; AI Video & Multimodal; AI Ecosystems & Agentic; Web Development & Database; Pengajaran & Instructional Design; serta Project Management.",href:"#keahlian",label:"JELAJAHI SKILLS"},
 experience:{keys:["pengalaman","kerja","karier","karir","bulog","gambiran","nissan","indomobil","administrasi","dapodik","guru","kurikulum"],answer:"Pengalaman yang ditampilkan mencakup tiga tahun di SMP Negeri 2 Gambiran (2022–2024) dengan empat tanggung jawab: tata usaha, Dapodik, kurikulum, dan pengajaran. Riwayat lain mencakup dukungan administrasi di Perum BULOG Kanwil Jawa Timur, digital marketing dan sales support otomotif, serta pengembangan web mandiri melalui ChikaByte Digital.",href:"#pengalaman",label:"LIHAT PENGALAMAN"},
 projects:{keys:["proyek","project","portfolio","produk","aplikasi","sistem","dashboard","rapor","presensi","website"],answer:"Portfolio memuat proyek pengembangan web dan sistem sekolah, termasuk solusi administrasi, pengolahan data, rapor digital, presensi, serta karya kreatif dan eksperimen produk. Buka bagian proyek untuk melihat konteks dan detail yang tersedia.",href:"#proyek",label:"LIHAT PROYEK"},
 education:{keys:["pendidikan","sekolah","kuliah","universitas","smk","gelar","ipk","kampus","s.pd","pens"],answer:"Riwayat pendidikan dan pelatihan disajikan pada bagian perjalanan karier. Di sana terdapat latar Teknologi Informasi, Pendidikan Bahasa Inggris, serta pelatihan dan pencapaian yang tercantum di portfolio.",href:"#perjalanan",label:"LIHAT PENDIDIKAN"},
 about:{keys:["siapa","tentang","profil","prima","ringkasan","bio","biodata"],answer:"Prima Raga Anyani adalah profesional multidisipliner dengan latar Teknologi Informasi dan Pendidikan Bahasa Inggris. Fokus pengalamannya meliputi administrasi dan data, pengembangan solusi digital, pemasaran, serta produksi konten kreatif berbantuan AI.",href:"#tentang",label:"TENTANG PRIMA"},
 contact:{keys:["kontak","hubungi","email","whatsapp","nomor","telepon","alamat"],answer:"Informasi kontak tersedia pada bagian kontak website. Silakan gunakan kanal email atau WhatsApp yang tercantum di sana.",href:"#kontak",label:"BUKA KONTAK"},
 cv:{keys:["cv","curriculum vitae","resume","unduh","download"],answer:"CV tersedia dalam pilihan PDF edisi gelap dan edisi terang yang ramah cetak. Gunakan tombol pilihan CV pada website untuk membuat dokumen.",href:"pdf",label:"PILIH CV"}
};
function assistNormalize(v){return String(v||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim()}
function assistReply(question){
 var qn=assistNormalize(question),best=null,score=0;
 Object.keys(assistTopics).forEach(function(k){var t=assistTopics[k],n=0;t.keys.forEach(function(word){var w=assistNormalize(word);if(qn.indexOf(w)>-1)n+=w.indexOf(" ")>-1?3:1});if(n>score){score=n;best=t}});
 var answer=q("#assistAnswer"),links=q("#assistLinks");links.innerHTML="";
 if(!qn){answer.textContent="Tulis pertanyaan terlebih dahulu. Contoh: Apa tanggung jawab Prima di SMP Negeri 2 Gambiran?";return}
 if(!best){answer.textContent="Saya belum menemukan topik itu di informasi portfolio yang tersedia. Coba tanyakan tentang skills, pengalaman kerja, pendidikan, proyek, profil, CV, atau kontak. Saya hanya menjawab berdasarkan konten website.";return}
 answer.textContent=best.answer;
 if(best.href==="pdf"){var btn=document.createElement("button");btn.type="button";btn.textContent=best.label+" ↗";btn.addEventListener("click",function(){var trigger=q("[data-open-pdf]");if(trigger)trigger.click()});links.appendChild(btn)}
 else{var a=document.createElement("a");a.href=best.href;a.textContent=best.label+" ↗";a.addEventListener("click",function(){toggleAssist(false)});links.appendChild(a)}
}
assistForm.addEventListener("submit",function(e){e.preventDefault();assistReply(assistInput.value)});
qa("[data-assist]").forEach(function(b){b.addEventListener("click",function(){var key=b.getAttribute("data-assist"),examples={skills:"Apa saja skills dan tools yang dikuasai?",experience:"Ceritakan pengalaman kerja Prima.",projects:"Apa proyek unggulan Prima?",education:"Bagaimana riwayat pendidikan Prima?"};assistInput.value=examples[key]||key;assistReply(assistInput.value)})});
var gameScore=0;qa("[data-answer]").forEach(function(b){b.addEventListener("click",function(){var good=b.getAttribute("data-answer")==="a";qa("[data-answer]").forEach(function(x){x.disabled=true;x.style.opacity=x===b?"1":".5"});if(good)gameScore=1;q("#gameScore").textContent="SKOR: "+gameScore+" / 1";q("#gameFeedback").textContent=good?"Tepat. PHP + MySQL adalah pilihan masuk akal untuk aplikasi administrasi berbasis server: backend menangani aturan bisnis, database menyimpan data terstruktur.":"Belum tepat. Pikirkan kebutuhan autentikasi, penyimpanan data terstruktur, validasi, dan laporan. PHP + MySQL lebih relevan untuk skenario ini.";})});
q("#gameNext").addEventListener("click",function(){gameScore=0;q("#gameScore").textContent="SKOR: 0 / 1";q("#gameFeedback").textContent="Pilih salah satu opsi →";qa("[data-answer]").forEach(function(x){x.disabled=false;x.style.opacity="1"})});
})();


/* === EXTRA INTERACTION LAYER: COMMAND PALETTE + AMBIENT FIELD === */
(function(){
 var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 var bg=document.querySelector(".bg-layers");
 if(bg&&!document.getElementById("ambientCanvas")&&!reduced){
  var canvas=document.createElement("canvas");canvas.id="ambientCanvas";canvas.setAttribute("aria-hidden","true");bg.appendChild(canvas);
  var ctx=canvas.getContext("2d"),w=0,h=0,dpr=Math.min(window.devicePixelRatio||1,1.6),nodes=[],raf=0,mouse={x:-9999,y:-9999};
  function resize(){w=bg.clientWidth||innerWidth;h=bg.clientHeight||innerHeight;canvas.width=Math.floor(w*dpr);canvas.height=Math.floor(h*dpr);canvas.style.width=w+"px";canvas.style.height=h+"px";ctx.setTransform(dpr,0,0,dpr,0,0);nodes=[];var n=Math.min(64,Math.max(24,Math.floor(w/24)));for(var i=0;i<n;i++)nodes.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.19,vy:(Math.random()-.5)*.19,r:Math.random()*1.5+.5})}
  function draw(){ctx.clearRect(0,0,w,h);for(var i=0;i<nodes.length;i++){var a=nodes[i];a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>w)a.vx*=-1;if(a.y<0||a.y>h)a.vy*=-1;var dx=mouse.x-a.x,dy=mouse.y-a.y,dist=Math.sqrt(dx*dx+dy*dy);if(dist<150){a.x-=dx*.0007;a.y-=dy*.0007}
   ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,Math.PI*2);ctx.fillStyle="rgba(199,245,45,.55)";ctx.fill();
   for(var j=i+1;j<nodes.length;j++){var b=nodes[j],xx=a.x-b.x,yy=a.y-b.y,dd=Math.sqrt(xx*xx+yy*yy);if(dd<118){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle="rgba(155,195,104,"+((1-dd/118)*.16)+")";ctx.lineWidth=.65;ctx.stroke()}}
  }raf=requestAnimationFrame(draw)}
  resize();draw();window.addEventListener("resize",function(){cancelAnimationFrame(raf);resize();draw()},{passive:true});
  window.addEventListener("pointermove",function(e){mouse.x=e.clientX;mouse.y=e.clientY},{passive:true});
 }
 document.querySelectorAll(".project-card,.proj-card,.case-study-card,.unique-item,.panel").forEach(function(card){
  card.addEventListener("pointermove",function(e){var r=card.getBoundingClientRect();card.style.setProperty("--spot-x",(e.clientX-r.left)+"px");card.style.setProperty("--spot-y",(e.clientY-r.top)+"px")},{passive:true});
 });
 var commands=[
  {label:"Beranda",hint:"Navigasi",run:function(){location.hash="#beranda"}},
  {label:"Tentang saya",hint:"Navigasi",run:function(){location.hash="#tentang"}},
  {label:"Pengalaman profesional",hint:"Navigasi",run:function(){location.hash="#pengalaman"}},
  {label:"Proyek dan portfolio",hint:"Navigasi",run:function(){location.hash="#proyek"}},
  {label:"Case studies",hint:"Navigasi",run:function(){location.hash="#case-studies"}},
  {label:"Live Product Lab",hint:"Navigasi",run:function(){location.hash="#product-lab"}},
  {label:"Mini challenge",hint:"Navigasi",run:function(){location.hash="#mini-game"}},
  {label:"Keahlian dan tools",hint:"Navigasi",run:function(){location.hash="#keahlian"}},
  {label:"Perjalanan dan pendidikan",hint:"Navigasi",run:function(){location.hash="#perjalanan"}},
  {label:"Biografi",hint:"Navigasi",run:function(){location.hash="#biografi"}},
  {label:"Kontak",hint:"Navigasi",run:function(){location.hash="#kontak"}},
  {label:"Unduh CV PDF",hint:"Aksi",run:function(){var b=document.querySelector("[data-open-pdf]");if(b)b.click()}},
  {label:"Recruiter mode",hint:"Tampilan",run:function(){var b=document.getElementById("recruiterToggle");if(b)b.click()}},
  {label:"Mode baca — teks lebih besar",hint:"Aksesibilitas",run:function(){document.body.classList.toggle("reading-mode");notify("Mode baca "+(document.body.classList.contains("reading-mode")?"aktif":"nonaktif"))}},
  {label:"Jeda / lanjutkan animasi",hint:"Aksesibilitas",run:function(){document.body.classList.toggle("motion-paused");notify("Animasi "+(document.body.classList.contains("motion-paused")?"dijeda":"dilanjutkan"))}},
  {label:"Kembali ke atas",hint:"Navigasi",run:function(){window.scrollTo({top:0,behavior:reduced?"auto":"smooth"})}}
 ];
 var trigger=document.createElement("button");trigger.className="command-trigger no-print";trigger.type="button";trigger.setAttribute("aria-label","Buka menu perintah");trigger.innerHTML='<span>⌘</span><span>QUICK NAV</span><kbd>Ctrl K</kbd>';document.body.appendChild(trigger);
 var overlay=document.createElement("div");overlay.className="command-overlay no-print";overlay.setAttribute("aria-hidden","true");
 overlay.innerHTML='<div class="command-box" role="dialog" aria-modal="true" aria-label="Menu perintah"><div class="command-search"><span>⌕</span><input type="search" placeholder="Cari halaman atau aksi..." aria-label="Cari perintah"><kbd>ESC</kbd></div><div class="command-results" role="listbox"></div><div class="command-foot"><span>↑ ↓ pilih · Enter jalankan</span><span>PRIMA / QUICK COMMAND</span></div></div>';
 document.body.appendChild(overlay);
 var input=overlay.querySelector("input"),results=overlay.querySelector(".command-results"),active=0,visible=[];
 function notify(msg){var t=document.getElementById("toast"),tx=document.getElementById("toastText");if(t&&tx){tx.textContent=msg;t.classList.add("show");setTimeout(function(){t.classList.remove("show")},2200)}}
 function render(){var term=input.value.trim().toLowerCase();visible=commands.filter(function(c){return (c.label+" "+c.hint).toLowerCase().indexOf(term)>-1});active=Math.min(active,Math.max(0,visible.length-1));results.innerHTML="";if(!visible.length){results.innerHTML='<div class="command-empty">Tidak ada perintah yang cocok.</div>';return}
  visible.forEach(function(c,i){var b=document.createElement("button");b.type="button";b.className="command-item"+(i===active?" active":"");b.setAttribute("role","option");b.setAttribute("aria-selected",String(i===active));var a=document.createElement("span");a.textContent=c.label;var sm=document.createElement("small");sm.textContent=c.hint;b.appendChild(a);b.appendChild(sm);b.addEventListener("mouseenter",function(){active=i;render()});b.addEventListener("click",function(){close();c.run()});results.appendChild(b)})
 }
 function open(){overlay.classList.add("open");overlay.setAttribute("aria-hidden","false");input.value="";active=0;render();setTimeout(function(){input.focus()},30)}
 function close(){overlay.classList.remove("open");overlay.setAttribute("aria-hidden","true");trigger.focus()}
 function runActive(){if(visible[active]){var c=visible[active];close();c.run()}}
 trigger.addEventListener("click",open);
 input.addEventListener("input",function(){active=0;render()});
 input.addEventListener("keydown",function(e){if(e.key==="ArrowDown"){e.preventDefault();active=Math.min(active+1,visible.length-1);render()}else if(e.key==="ArrowUp"){e.preventDefault();active=Math.max(0,active-1);render()}else if(e.key==="Enter"){e.preventDefault();runActive()}else if(e.key==="Escape"){e.preventDefault();close()}});
 overlay.addEventListener("click",function(e){if(e.target===overlay)close()});
 document.addEventListener("keydown",function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();if(overlay.classList.contains("open"))close();else open()}else if(e.key==="Escape"&&overlay.classList.contains("open"))close()});
})();


/* Reliable delegated Showreel controls: supports dynamically rendered highlight cards. */
document.addEventListener("click",function(e){
 var openBtn=e.target.closest("#showreelOpen");
 var closeBtn=e.target.closest("#showreelClose");
 var modal=q("#showreelModal");
 if(openBtn&&modal){
   modal.classList.add("open");
   modal.setAttribute("aria-hidden","false");
   document.body.style.overflow="hidden";
   var close=q("#showreelClose"); if(close)close.focus();
   return;
 }
 if(closeBtn&&modal){
   modal.classList.remove("open");
   modal.setAttribute("aria-hidden","true");
   document.body.style.overflow="";
   var trigger=q("#showreelOpen"); if(trigger)trigger.focus();
   return;
 }
 if(modal&&e.target===modal){
   modal.classList.remove("open");
   modal.setAttribute("aria-hidden","true");
   document.body.style.overflow="";
 }
});
document.addEventListener("keydown",function(e){
 var modal=q("#showreelModal");
 if(e.key==="Escape"&&modal&&modal.classList.contains("open")){
   modal.classList.remove("open");
   modal.setAttribute("aria-hidden","true");
   document.body.style.overflow="";
   var trigger=q("#showreelOpen");if(trigger)trigger.focus();
 }
});


/* Professional gallery: category filters and keyboard-accessible lightbox. */
(function(){
 var grid=document.getElementById("professionalGallery"),box=document.getElementById("galleryLightbox");
 if(!grid||!box)return;
 var cards=Array.prototype.slice.call(grid.querySelectorAll("[data-gallery-item]"));
 var active=0,visible=cards.slice(),lastFocus=null;
 var image=document.getElementById("galleryLightboxImage"),title=document.getElementById("galleryLightboxTitle"),description=document.getElementById("galleryLightboxDescription");
 function filtered(){return cards.filter(function(card){return !card.hidden})}
 function filter(value){
  cards.forEach(function(card){card.hidden=value!=="all"&&card.dataset.category!==value});
  visible=filtered();
  document.querySelectorAll("[data-gallery-filter]").forEach(function(btn){var on=btn.dataset.galleryFilter===value;btn.classList.toggle("is-active",on);btn.setAttribute("aria-pressed",String(on))});
 }
 function show(index){
  if(!visible.length)return;active=(index+visible.length)%visible.length;
  var card=visible[active];image.src=card.dataset.image;image.alt=card.querySelector("img").alt;
  title.textContent=card.dataset.title;description.textContent=card.dataset.description;
 }
 function open(card){visible=filtered();active=visible.indexOf(card);lastFocus=card;show(active);box.classList.add("open");box.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";box.querySelector(".gallery-lightbox-close").focus()}
 function close(){box.classList.remove("open");box.setAttribute("aria-hidden","true");document.body.style.overflow="";image.removeAttribute("src");if(lastFocus)lastFocus.focus()}
 document.querySelectorAll("[data-gallery-filter]").forEach(function(btn){btn.addEventListener("click",function(){filter(btn.dataset.galleryFilter)})});
 grid.addEventListener("click",function(e){var card=e.target.closest("[data-gallery-item]");if(card)open(card)});
 box.querySelector(".gallery-lightbox-close").addEventListener("click",close);
 box.querySelector(".gallery-lightbox-prev").addEventListener("click",function(){show(active-1)});
 box.querySelector(".gallery-lightbox-next").addEventListener("click",function(){show(active+1)});
 box.addEventListener("click",function(e){if(e.target===box)close()});
 document.addEventListener("keydown",function(e){if(!box.classList.contains("open"))return;if(e.key==="Escape")close();else if(e.key==="ArrowLeft")show(active-1);else if(e.key==="ArrowRight")show(active+1)});
})();
