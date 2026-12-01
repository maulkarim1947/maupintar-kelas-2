import type { StudyGuide, SubjectId } from '../types.ts';

export const MATERI_INTI_LIST: StudyGuide[] = [
  {
    subjectId: 'bahasa-indonesia',
    overview:
      'Buku Bahasa Indonesia Kelas 2 SD Kurikulum Merdeka ("Keluargaku Unik", Widjati Hartiningtyas & Eni Priyanti, Kemendikbudristek): Bab 1 Mengenal Perasaan, Bab 2 Menjaga Kesehatan, Bab 3 Berhati-hati di Mana Saja, dan Bab 4 Keluargaku Unik.',
    chapters: [
      {
        id: 'bi-bab-1',
        title: 'Bab 1 · Mengenal Perasaan',
        summary:
          'Memahami berbagai jenis perasaan melalui mimik wajah, alur cerita "Mimi Marah" dan cara menenangkan diri, membaca puisi anak, kata tanya ADiKSiMBa, serta penggunaan huruf kapital dan tanda baca sesuai EYD V.',
        keyConcepts: [
          'Mimik wajah perasaan: Senang & bangga (bibir tersenyum lebar melengkung ke atas, mata berbinar); Malu (wajah menunduk, pipi memerah, tidak enak hati karena berbuat kurang baik); Terkejut (mata membelalak lebar dan mulut terbuka bulat saat mendengar suara keras seperti petir); Sedih (murung, mata berkaca-kaca); Takut (gemetar, bersembunyi).',
          'Arti kata "lega" (KBBI): merasa senang, nyaman, dan tenteram kembali setelah kekhawatiran atau kesulitan selesai.',
          'Teks "Mimi Marah": Mimi dan adiknya (Kiki) berebut boneka hingga rusak. Arti "mengalah" (KBBI) = mengaku kalah atau sengaja tidak mempertahankan keinginan agar tidak bertengkar demi kerukunan. Setelah menenangkan diri, adik memperbaiki boneka yang rusak dan mereka berdua saling meminta maaf lalu berdamai.',
          'Cara menenangkan diri saat marah atau kesal: menarik napas dalam-dalam, mengembuskan perlahan, dan berhitung 1 sampai 10 (tidak berteriak atau melempar barang).',
          'Puisi anak: karya sastra yang disusun dalam bait-bait indah, memiliki rima atau irama, dan dibacakan dengan mimik wajah serta intonasi suara yang sesuai isi puisi.',
        ],
        rulesAndFormulas: [
          'Huruf kapital (EYD V): wajib pada awal kalimat, nama diri orang (Wulan), nama hari (Senin), dan nama kota/wilayah (Sidoarjo). Kata "hari" tetap huruf kecil.',
          'Tanda titik (.): dipakai di akhir kalimat berita/pernyataan (Contoh: Adik merapikan mainannya di ruang keluarga.).',
          'Tanda koma (,): dipakai di antara unsur perincian lebih dari dua benda sebelum kata "dan" (Contoh: Ibu membeli gula, tepung, dan minyak goreng.).',
          'Tanda tanya (?) & 6 Kata Tanya ADiKSiMBa: Apa (benda/kejadian), Di mana (tempat — "Di mana" ditulis terpisah), Kapan (waktu), Siapa (orang/pelaku), Mengapa (sebab/alasan), Bagaimana (cara/keadaan).',
        ],
        thinkingPattern:
          'Amati mimik wajah dan sikap tokoh pada bacaan untuk menentukan perasaannya. Untuk soal ejaan, cek 4 wajib huruf kapital (awal kalimat, orang, hari, kota) serta tanda baca akhir kalimat (titik = berita, tanya = bertanya, seru = perintah/larangan)!',
      },
      {
        id: 'bi-bab-2',
        title: 'Bab 2 · Menjaga Kesehatan',
        summary:
          'Membiasakan posisi membaca yang sehat, menjaga kesehatan mata dari layar gawai dengan aturan 20-20-20, membaca grafik batang sederhana, serta menganalisis unsur kalimat S-P-O-K.',
        keyConcepts: [
          'Teks "Kacamata Kadek": Kadek harus memakai kacamata sesuai anjuran dokter agar tulisan di papan tulis terlihat jelas. Posisi membaca yang sehat: duduk tegak, cahaya ruangan cukup terang, dan jarak aman mata ke buku minimal 30 sentimeter.',
          'Aturan 20-20-20 saat memakai gawai: setiap 20 menit menatap layar, alihkan pandangan ke benda berjarak minimal 20 kaki (sekitar 6 meter) selama 20 detik.',
          'Makanan bergizi kaya vitamin A untuk kesehatan mata: wortel, bayam, tomat, dan buah pepaya.',
          'Gawai (KBBI): peranti elektronik atau mekanis dengan fungsi praktis (contoh: telepon pintar, laptop, komputer tablet).',
          'Membaca grafik batang tegak: tinggi batang menunjukkan jumlah data. Selisih dihitung dengan mengurangi data terbanyak dengan data tersedikit (Jeruk 12 - Pisang 5 = 7 siswa).',
        ],
        rulesAndFormulas: [
          'Subjek (S) = pelaku yang melakukan pekerjaan (contoh: Kucing peliharaan Gina, Wulan).',
          'Predikat (P) = kata kerja atau tindakan yang dilakukan pelaku (contoh: menangkap, memakan, menyiram).',
          'Objek (O) = benda atau sasaran langsung tepat setelah kata kerja aktif (contoh: buah pepaya manis).',
          'Keterangan (K) = penjelas tempat (di teras rumah, di halaman) atau penjelas waktu (pada pagi hari).',
        ],
        thinkingPattern:
          'Untuk mencari Subjek, tanya "Siapa pelakunya?". Untuk Objek, tanya "Apa yang dimakan/ditangkap?". Kata yang diawali "di + nama tempat" selalu menjadi Keterangan Tempat!',
      },
      {
        id: 'bi-bab-3',
        title: 'Bab 3 · Berhati-hati di Mana Saja',
        summary:
          'Mengutamakan keselamatan di jalan raya (trotoar, zebra cross, 4T) dan keselamatan di rumah (listrik, benda tajam, kompor), membaca tanda peringatan serta larangan, dan membedakan kata depan "di" dengan awalan "di-".',
        keyConcepts: [
          'Keselamatan pejalan kaki di jalan raya: berjalan di trotoar (jalur khusus yang ditinggikan di tepi jalan), menyeberang di zebra cross saat lampu kendaraan menyala merah (kendaraan wajib berhenti total).',
          'Aturan 4T sebelum menyeberang jalan: (1) Tunggu sebentar, (2) Tengok kanan, (3) Tengok kiri, (4) Tengok kanan lagi.',
          'Keselamatan di dalam rumah: tidak menyentuh stopkontak atau kabel listrik dengan tangan basah; menggunakan benda tajam (pisau, gunting) dengan hati-hati dan didampingi orang tua; menjauhi kompor menyala saat bermain.',
          'Mengenal tanda/rambu keselamatan: Tanda Peringatan berbentuk segitiga kuning/hitam mengingatkan adanya bahaya (seperti lantai licin atau tegangan listrik); Tanda Larangan berbentuk lingkaran merah dengan garis miring melarang tindakan tertentu (seperti dilarang masuk/merokok); Tanda Petunjuk berwarna biru/hijau memberi arah aman.',
          'Kalimat perintah larangan: diawali kata "Jangan" atau "Dilarang" (misal: "Jangan bermain kejar-kejaran di tepi jalan raya!") dan diakhiri tanda seru (!).',
        ],
        rulesAndFormulas: [
          'Kata depan "di" ditulis TERPISAH jika diikuti kata benda penunjuk tempat/lokasi (contoh: di lemari, di ruang kelas, di rumah).',
          'Awalan "di-" ditulis SERANGKAI (digabung) jika membentuk kata kerja pasif (contoh: disimpan, ditemukan, dibantu, dipakai, dipilin).',
        ],
        thinkingPattern:
          'Uji cepat kata "di": jika bisa diganti dengan "ke" atau "dari" (di rumah -> ke rumah), tulis DIPISAH. Untuk rambu keselamatan: kuning = peringatan hati-hati; merah dicoret = larangan keras!',
      },
      {
        id: 'bi-bab-4',
        title: 'Bab 4 · Keluargaku Unik',
        summary:
          'Mengenal keluarga inti dan keluarga besar, tas Noken Papua dalam bacaan "Noken Kebanggaan Kami", membedakan kalimat fakta dan opini, membaca tabel jadwal piket, serta mengubah kalimat aktif menjadi pasif.',
        keyConcepts: [
          'Keluarga inti terdiri atas ayah, ibu, dan anak (anak pertama/tertua = anak sulung; anak terakhir/termuda = anak bungsu). Keluarga besar = keluarga inti ditambah kakek, nenek, paman, dan bibi.',
          'Teks "Noken Kebanggaan Kami": Alex memakai noken kuning buatan mendiang neneknya. Noken adalah tas rajut tradisional Papua terbuat dari serat kulit kayu pohon genemo dan disangkutkan di kepala/dahi.',
          'Memilin (KBBI): memutar atau memintal beberapa helai serat kulit kayu memakai tangan hingga menjadi benang/tali sebelum dirajut menjadi noken.',
          'Membedakan Fakta vs Opini: Fakta adalah pernyataan nyata yang terjadi dan dapat dibuktikan semua orang (contoh: "Noken terbuat dari serat kulit kayu genemo."). Opini adalah pendapat atau perasaan pribadi yang belum tentu sama bagi tiap orang, sering memakai kata "menurutku", "sangat lucu", "paling bagus" (contoh: "Menurutku, noken kuning milik Alex sangat indah.").',
          'Membaca tabel (misal Jadwal Piket Keluarga David): temukan pertemuan baris mendatar (nama anggota keluarga) dengan kolom tegak (hari Sabtu/Minggu).',
        ],
        rulesAndFormulas: [
          'Kalimat Aktif: Subjek melakukan pekerjaan, predikat berawalan me- (Contoh: Mama memilin serat kulit kayu pohon genemo menjadi benang).',
          'Kalimat Pasif: Subjek dikenai pekerjaan, predikat berawalan di- (Contoh: Serat kulit kayu genemo dipilin oleh Mama menjadi benang).',
        ],
        thinkingPattern:
          'Untuk membedakan Fakta vs Opini, tanyakan: apakah bisa dilihat dan dibuktikan kebenarannya? Jika ya -> Fakta; jika berupa pendapat/pujian pribadi ("menurutku", "sangat indah") -> Opini. Untuk aktif ke pasif, tukar Objek ke depan dan ubah me- menjadi di-!',
      },
    ],
    sources: [
      {
        title: 'Buku Bahasa Indonesia: Keluargaku Unik untuk SD/MI Kelas II (Widjati Hartiningtyas & Eni Priyanti)',
        publisher: 'Kemendikdasmen RI (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Pedoman Resmi Ejaan Bahasa Indonesia yang Disempurnakan (EYD Edisi V)',
        publisher: 'Badan Pengembangan dan Pembinaan Bahasa Kemendikbudristek',
        url: 'https://ejaan.kemdikbud.go.id/',
      },
      {
        title: 'Kamus Besar Bahasa Indonesia (KBBI Daring)',
        publisher: 'Badan Bahasa Kemendikbudristek',
        url: 'https://kbbi.kemdikbud.go.id/',
      },
      {
        title: 'Mengenal Tas Tradisional Noken Papua',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Noken',
      },
    ],
  },
  {
    subjectId: 'bahasa-jawa',
    overview:
      'Kurikulum Muatan Lokal Basa Jawa Jawa Timur & Kab. Sidoarjo ("Tantri Basa Kelas 2 SD"): Wulangan 1 Alam Semesta & Swara Jejeg-Miring, Wulangan 2 Dolanan Tradhisional & Aran Anak Kewan, Wulangan 3 Pacelathon & Basa Krama, sarta Wulangan 4 Pola Ukara J-W-L-K, Teks Narasi & Jinis Dongeng.',
    chapters: [
      {
        id: 'bj-bab-1',
        title: 'Wulangan 1 · Alam Semesta & Swara Jejeg lan Swara Miring',
        summary:
          'Mangerteni perangan utama alam semesta (srengenge, banyu, bumi) sarta paugeran pangucapan aksara vokal basa Jawa kang kaperang dadi swara jejeg (sampurna) lan swara miring (owah unine).',
        keyConcepts: [
          'Perangan utama alam kang dibutuhake kabeh titah urip: srengenge (menehi cahya lan panas ing wayah awan), banyu (kanggo ngombe, adus, lan nyirami tanduran supaya ora garing), sarta lemah/bumi.',
          'Swara Jejeg (swara sampurna): swara vokal kang pangucapane padha persis karo swara aksara Jawa asline (ora owah).',
          'Swara Miring (swara ora sampurna): swara vokal kang pangucapane owah utawa beda karo aksara Jawa asline.',
          'Swara "a" jejeg ing aksara Jawa legena diwaca /ɔ/ (mirib swara o ing basa Indonesia): sapa, apa, ana, desa, sega, mara. Dene swara "a" miring diwaca /a/ rata: bapak, anak, jaran, pasar, sekolah.',
          'Swara "i" jejeg [i]: pari, wesi, pipi, siji, iki, kuwi. Swara "i" miring (rada menga [ɪ]): piring, gadhing, adhik, lading, dhuwit.',
          'Swara "u" jejeg [u]: udan, guru, biru, maju, sapu. Swara "u" miring [ʊ]: watuk, sarung, wisuh, weruh, kapuk.',
        ],
        rulesAndFormulas: [
          'Swara "e" ana telung jinis: (1) e jejeg/taling [é] = sate, lele, jahe, kowe; (2) e pepet [ê] = pelem, sega, wareg; (3) e miring [è] = bebek, golek, mepek.',
          'Swara "o" jejeg [o]: soto, loro, toko, kono, kilo, belo. Swara "o" miring [ɔ/å]: kodhok, dhondhong, terong, adoh.',
        ],
        thinkingPattern:
          'Eling-eling paugeran Tantri Basa: vokal "a" jejeg unine /ɔ/ kaya "sapa, desa, sega", dene "a" miring unine /a/ rata kaya "bapak, anak". Kanggo vokal i, u, e, o, sing unine cetha padha aksarane iku jejeg!',
      },
      {
        id: 'bj-bab-2',
        title: 'Wulangan 2 · Dolanan Tradhisional & Aran Anak Kewan',
        summary:
          'Ngenal piranti lan mupangate maneka warna dolanan tradhisional Jawa sarta ngapalake aran-arane anak kewan (sato kewan) ing pasinaon tembang lan lingkungan.',
        keyConcepts: [
          'Dhakon: dolanan wong loro adhep-adhepan nganggo papan kayu bolong-bolong lan wiji kewuk (nglatih kapinteran etungan). Egrang: mlaku nganggo rong lonjor pring dawa mawa pancadan (nglatih keseimbangan awak).',
          'Dolanan diiringi tembang bebarengan: Jamuran lan Cublak-cublak Suweng. Dolanan beregu ing lapangan: Gobag Sodor (Hadang) lan Bentengan.',
          'Mupangate dolanan tradhisional: nglatih urip guyub rukun, jujur, gotong-royong, lan njaga kasarasan awak.',
          'Aran Anak Kewan ing Basa Jawa: Anak sapi = pedhet · Anak wedhus = cempe · Anak pitik = kuthuk · Anak bebek = meri · Anak jaran = belo · Anak asu = kirik · Anak gajah = bledug · Anak macan = gogor · Anak tikus/ula = cindhil.',
        ],
        rulesAndFormulas: [
          'Pasangan Dolanan: Papan kayu + kewuk = Dhakon · Pring + pancadan = Egrang · Tembang = Jamuran & Cublak-cublak Suweng.',
          'Pasangan Anak Kewan: Sapi -> Pedhet · Wedhus -> Cempe · Pitik -> Kuthuk · Bebek -> Meri · Jaran -> Belo.',
        ],
        thinkingPattern:
          'Gatekna ciri pirantine dolanan lan pasangkan aran anak kewan sing kerep metu ing SAS Jawa Timur: pedhet (sapi), cempe (wedhus), kuthuk (pitik), meri (bebek), belo (jaran)!',
      },
      {
        id: 'bj-bab-3',
        title: 'Wulangan 3 · Pacelathon & Unggah-Ungguh Basa Krama',
        summary:
          'Maragakake pacelathon kanthi polatan (ekspresi) kang trep sarta migunakake tembung krama alus lan krama inggil kanthi sopan nalika guneman karo wong tuwa utawa guru.',
        keyConcepts: [
          'Nalika maragakake pacelathon isi kabar bungah/seneng (umpamane menang lomba), praupane paraga kudu katon sumringah lan mesem.',
          'Basa Ngoko digunakake karo kanca sapantaran kang wis kulina, dene Basa Krama Alus digunakake bocah enom marang wong tuwa (bapak, ibu, simbah, guru) utawa wong kang diajeni.',
          'Tuladha owahan ukara ngoko -> krama: "Ibu lunga menyang pasar numpak becak" dadi "Ibu tindak dhateng peken nitih becak."',
          'Tuladha liyane: "Mbah Kakung lara untu" -> "Mbah Kakung gerah waja." / "Bapak ngombe kopi" -> "Bapak ngunjuk kopi."',
        ],
        rulesAndFormulas: [
          'Kosakata Krama Inggil / Krama Alus wajib apal: Mangan = Dhahar · Ngombe = Ngunjuk · Turu = Sare · Adus = Siram · Lunga = Tindak · Mulih = Kondur · Tuku = Mundhut · Lara = Gerah · Sirah = Mustaka · Mripat = Paningal · Alis = Imba · Menyang = Dhateng · Pasar = Peken · Numpak = Nitih.',
        ],
        thinkingPattern:
          'Yen ngowahi ukara ngoko menyang basa krama, gantinen tembung kriya (lunga -> tindak, numpak -> nitih), tembung katrangan (menyang -> dhateng), lan tembung aran (pasar -> peken) siji mbaka siji!',
      },
      {
        id: 'bj-bab-4',
        title: 'Wulangan 4 · Pola Ukara (J-W-L-K), Teks Narasi & Jinis Dongeng',
        summary:
          'Nulis teks palapuran kagiyatan padinan, milah unsur ukara (Jejer, Wasesa, Lesan, Katrangan), mangerteni struktur sarta unsur intrinsik teks narasi, lan ngenal jinis-jinise dongeng.',
        keyConcepts: [
          'Teks Palapuran: karangan kang nyritakake asil kagiyatan nyata padinan ing omah utawa sekolah (ngresiki paturon, nyapu latar, sinau, lan nggarap PR).',
          'Unsur Ukara (J-W-L-K): Jejer (J) = paraga kang tumindak; Wasesa (W) = tembung kriya/pakaryan; Lesan (L) = barang kang dikenani pakaryan; Katrangan (K) = nuduhake panggonan ("ing toko") utawa wektu ("mau esuk", "jam setengah pitu").',
          'Tuladha ukara K-J-W-L: "Wingi sore (K) Risma (J) tuku (W) roti (L)." Tuladha J-W-L-K: "Dita (J) tuku (W) kaos biru (L) ing toko (K)."',
          'Struktur Teks Narasi: (1) Orientasi (pambuka nepungake paraga, wektu, panggonan), (2) Komplikasi (muncul prakara/masalah), (3) Resolusi (pangudhare utawa cara ngrampungake masalah), (4) Koda (panutup/dudutan/amanat).',
          'Unsur Intrinsik Crita: Tema (gagasan pokok/underaning crita), Paraga (tokoh), Alur (rerangkening kadadeyan urut wektu), Latar (panggonan, wektu, kahanan — dudu kadadeyan), lan Amanat (pesen moral).',
        ],
        rulesAndFormulas: [
          'Jinis-Jinis Dongeng Jawa: (1) Fabel = dongeng kang paragane kewan nanging bisa guneman lan tumindak kaya manungsa (tuladha: Kancil lan Baya); (2) Legenda = dongeng asal-usule sawijining papan panggonan (tuladha: Rawa Pening); (3) Mite = dongeng kapercayan babagan roh utawa dewa; (4) Sage = dongeng babagan sejarah utawa kepahlawanan.',
        ],
        thinkingPattern:
          'Pilah ukara saka kiwa menyang tengen: sapa tumindak (J), nglakoni apa (W), apa sing dikenani (L), kapan/ing ngendi (K). Yen ana pitakonan dongeng kewan bisa guneman kaya Kancil lan Baya, wangsulane mesthi FABEL!',
      },
    ],
    sources: [
      {
        title: 'Buku Tantri Basa Kelas 2 SD/MI (Kurikulum Muatan Lokal Jawa Timur)',
        publisher: 'Dinas Pendidikan Provinsi Jawa Timur',
        url: 'https://rumah.pendidikan.go.id/',
      },
      {
        title: 'Mengenal Bahasa Jawa & Ragam Unggah-Ungguh Ngoko-Krama',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Bahasa_Jawa',
      },
      {
        title: 'Pengertian Fabel sebagai Dongeng Tokoh Hewan',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Fabel',
      },
      {
        title: 'Permainan Tradisional Dhakon / Congklak & Egrang',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Congklak',
      },
    ],
  },
  {
    subjectId: 'btq',
    overview:
      'Modul Muatan Lokal BTQ Kelas 2 SD Semester 1 (Dispendik & Kemenag Kab. Sidoarjo): Kaidah Penulisan & Penyambungan Huruf Hijaiah, Angka Arab, Harakat Dasar-Tanwin-Sukun-Tasydid & Mad Thabi’i, Surah Al-Fatihah, serta Surah Al-Ikhlas.',
    chapters: [
      {
        id: 'btq-bab-1',
        title: 'Bab 1 · Huruf Hijaiah, Bentuk Sambung & Angka Arab',
        summary:
          'Memahami arah penulisan Arab dari kanan ke kiri, perubahan bentuk huruf di awal-tengah-akhir, 6 huruf pemutus, bentuk huruf Hamzah, mengurai dan merangkai kata, serta mengenal angka Arab 1–10.',
        keyConcepts: [
          'Huruf Arab/hijaiah selalu ditulis dan dibaca dari KANAN ke KIRI. Jumlah huruf hijaiah umumnya 29 (bila Alif & Hamzah dipisah), 28 (bila disatukan), atau 30 (bila ditambah Lam-Alif لا).',
          'Perubahan bentuk huruf: Ba’ di awal (بَـ pada بَقَرَ), Kaf di awal (كَـ) & tengah (ـكَـ pada سَكَتَ), Ha’ kecil di tengah (ـحَـ pada جَحَدَ), serta Mim di tengah kata berbentuk kepala bulat bertangkai kanan-kiri (ـمـ).',
          'Huruf Tha’ (ط) dan Zha’ (ظ) bentuk pokoknya tetap utuh tidak berubah di awal, tengah, maupun akhir kata (hanya bertambah garis penyambung).',
          'Huruf Hamzah (ء) ditulis dalam 4 keadaan: berdiri sendiri (ء), di atas/bawah Alif (أ / إ), di atas Ya’ tanpa titik (ئـ), dan di atas Wau (ؤ).',
          'Mengenal Angka Arab Timur (1–10): ١ (1 wahidun), ٢ (2 itsnaani), ٣ (3 tsalaatsatun), ٤ (4 arba’atun), ٥ (5 khamsatun), ٦ (6 sittatun), ٧ (7 sab’atun), ٨ (8 tsamaaniyatun), ٩ (9 tis’atun), ١٠ (10 ‘asyaratun).',
        ],
        rulesAndFormulas: [
          '6 Huruf Pemutus (hanya dapat disambung dari kanan, TIDAK bisa disambung ke kiri): Alif (ا), Dal (د), Dzal (ذ), Ra’ (ر), Zai (ز), dan Wau (و). Hafalkan: "A-Da-Dza-Ra-Za-Wa".',
          'Mengurai kata ke huruf lepas: كِتَابٌ -> كِ تَ ا بٌ | أَحْسَنَ -> أَ حْ سَ نَ. Merangkai kata: عَ بْ دُ هُ -> عَبْدُهُ | جَ نَّ ةً -> جَنَّةً.',
        ],
        thinkingPattern:
          'Cek setiap huruf mulai dari sebelah KANAN! Jika bertemu 6 huruf pemutus (ا د ذ ر ز و), huruf di sebelah kirinya wajib ditulis terpisah!',
      },
      {
        id: 'btq-bab-2',
        title: 'Bab 2 · Harakat Dasar, Tanwin, Sukun, Tasydid & Mad Thabi’i',
        summary:
          'Menguasai seluruh tanda baca Al-Qur’an: harakat dasar (fathah, kasrah, dammah), harakat tanwin (fathatain, kasratain, dammatain), tanda mati (sukun), tanda tekan ganda (tasydid), dan bacaan panjang (mad thabi’i).',
        keyConcepts: [
          'Harakat Dasar: Fathah ( ـَ ) di atas huruf berbunyi "a"; Kasrah ( ـِ ) garis miring kecil di bawah huruf berbunyi "i"; Dammah ( ـُ ) di atas huruf berbunyi "u".',
          'Harakat Tanwin (bunyi vokal berakhiran "-n" di akhir kata benda): Fathatain ( ـً , dua garis di atas) berbunyi "-an" (contoh: كِتَابًا = kitaaban); Kasratain ( ـٍ , dua garis di bawah) berbunyi "-in"; Dammatain ( ـٌ , dua dammah di atas) berbunyi "-un" (contoh: كِتَابٌ = kitaabun).',
          'Tanda Sukun ( ـْ ) mematikan bunyi huruf mati: يُوَسْوِسُ (yuwaswisu — sukun pada huruf Sin di Surah An-Nas ayat 5).',
          'Tanda Tasydid / Syiddah ( ـّ ) menggandakan atau menekan bunyi huruf: وَتَبَّ (wa tabba — tasydid pada Ba’ di Surah Al-Lahab ayat 1).',
          'Mad Thabi’i (bacaan panjang 2 harakat): pada lafaz مُسْتَقِيْمٌ (mustaqiimun) terdapat mad pada huruf Qaf kasrah diikuti Ya’ sukun; pada أَبَابِيْلَ (abaabiila) terdapat mad pada Ba’ fathah-Alif dan Ba’ kasrah-Ya’ sukun.',
        ],
        rulesAndFormulas: [
          'Rumus Tanwin: Fathatain (ـً) = -an · Kasratain (ـٍ) = -in · Dammatain (ـٌ) = -un.',
          'Rumus Mad Thabi’i: Fathah + ا = ā · Kasrah + يْ = ī · Dammah + وْ = ū.',
        ],
        thinkingPattern:
          'Bedakan harakat tunggal (a-i-u) dengan harakat ganda/tanwin (-an, -in, -un)! Cek juga apakah ada huruf Ya’ sukun/Alif/Wau sukun untuk panjang 2 ketukan (Mad Thabi’i).',
      },
      {
        id: 'btq-bab-3',
        title: 'Bab 3 · Surah Al-Fatihah',
        summary:
          'Memahami identitas surah, nama lain, jumlah dan urutan 7 ayat, bacaan tartil beserta transliterasi baku Kemenag RI, dan arti Surah Al-Fatihah.',
        keyConcepts: [
          'Surah Al-Fatihah berarti Pembukaan, merupakan surah ke-1 dalam Al-Qur’an, golongan Makkiyah, terdiri atas 7 ayat (Mushaf Standar Indonesia menghitung Basmalah sebagai ayat ke-1).',
          'Nama lain Surah Al-Fatihah: Ummul Qur’an / Ummul Kitab (induk seluruh isi Al-Qur’an) dan As-Sab’ul Matsani (tujuh ayat yang dibaca berulang-ulang dalam setiap rakaat salat).',
          'Ayat ke-2: اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ (Al-hamdu lillaahi rabbil-‘aalamiin) = Segala puji bagi Allah, Tuhan seluruh alam.',
          'Ayat ke-4: مٰلِكِ يَوْمِ الدِّيْنِ (Maaliki yaumid-diin) = Pemilik hari pembalasan.',
          'Ayat ke-5: اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ (Iyyaaka na’budu wa iyyaaka nasta’iin) = Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami memohon pertolongan.',
          'Akhir ayat ke-7: غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّاۤلِّيْنَ dibaca ghairil-maghdhuubi ‘alaihim wa ladh-dhaalliin.',
        ],
        rulesAndFormulas: [
          'Urutan 7 ayat: (1) Bismillaahir-rahmaanir-rahiim -> (2) Al-hamdu lillaahi rabbil-‘aalamiin -> (3) Ar-rahmaanir-rahiim -> (4) Maaliki yaumid-diin -> (5) Iyyaaka na’budu wa iyyaaka nasta’iin -> (6) Ihdinash-shiraathal-mustaqiim -> (7) Shiraathalladziina an’amta ‘alaihim ghairil-maghdhuubi ‘alaihim wa ladh-dhaalliin.',
        ],
        thinkingPattern:
          'Hafalkan awal tiap ayat dari 1 hingga 7 secara berurutan supaya tidak tertukar antara ayat ke-2 (Al-hamdu), ayat ke-4 (Maaliki), ayat ke-5 (Iyyaaka na’budu), dan akhir ayat ke-7 (ghairil-maghdhuubi...).',
      },
      {
        id: 'btq-bab-4',
        title: 'Bab 4 · Surah Al-Ikhlas',
        summary:
          'Memahami identitas surah, lafaz ayat 1–4, terjemahan lengkap, serta pengamalan tauhid dan larangan perbuatan syirik dalam Surah Al-Ikhlas.',
        keyConcepts: [
          'Surah Al-Ikhlas adalah surah ke-112 di dalam Al-Qur’an, terletak pada Juz ke-30 (Juz ‘Amma), tergolong surah Makkiyah, dan terdiri atas 4 ayat.',
          'Pokok kandungan Surah Al-Ikhlas: memurnikan keyakinan akan keesaan Allah Swt. (tauhid).',
          'Ayat ke-1: قُلْ هُوَ اللّٰهُ اَحَدٌ (Qul huwallaahu ahad) = Katakanlah, Dialah Allah, Yang Maha Esa.',
          'Ayat ke-2: اَللّٰهُ الصَّمَدُ (Allaahush-shamad) = Allah tempat bergantung dan meminta segala sesuatu.',
          'Ayat ke-3: لَمْ يَلِدْ وَلَمْ يُوْلَدْ (Lam yalid wa lam yuulad) = Allah tidak beranak dan tidak pula diperanakkan.',
          'Ayat ke-4: وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ = Dan tidak ada sesuatu pun yang setara dengan-Nya.',
          'Orang yang menyekutukan Allah Swt. disebut musyrik dan perbuatannya adalah syirik. Pelajar muslim beribadah dan berdoa hanya kepada Allah Swt.',
        ],
        rulesAndFormulas: [
          'Kunci makna Al-Ikhlas: Ahad = Maha Esa · Ash-Shamad = Tempat bergantung/meminta · Lam yalid wa lam yuulad = Tidak beranak & tidak diperanakkan.',
        ],
        thinkingPattern:
          'Ingat urutan 4 ayatnya: (1) Ahad, (2) Ash-Shamad, (3) Lam yalid wa lam yuulad, (4) Wa lam yakun lahuu kufuwan ahad. Menyekutukan Allah = Syirik!',
      },
    ],
    sources: [
      {
        title: 'Al-Qur’an Digital Resmi Kementerian Agama RI (Surah Al-Fatihah & Al-Ikhlas)',
        publisher: 'Lajnah Pentashihan Mushaf Al-Qur’an Kemenag RI',
        url: 'https://quran.kemenag.go.id/',
      },
      {
        title: 'Mengenal Huruf Hijaiyah & Kaidah Abjad Arab',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Abjad_Arab',
      },
      {
        title: 'Mengenal Sistem Angka Arab Timur',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Angka_Arab_Timur',
      },
      {
        title: 'Terjemahan & Tafsir Surah Al-Fatihah dan Surah Al-Ikhlas',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Surah_Al-Fatihah',
      },
    ],
  },
  {
    subjectId: 'matematika',
    overview:
      'Buku Matematika SD/MI Kelas II Kurikulum Merdeka (Dara Retno Wulan & Rasfaniwaty, Kemendikbudristek): Bab 1 Ayo Membilang sampai dengan 50, Bab 2 Penjumlahan dan Pengurangan, Bab 3 Bentuk di Sekitar Kita, dan Bab 4 Posisi Benda dan Pola di Sekitar Kita.',
    chapters: [
      {
        id: 'mtk-bab-1',
        title: 'Bab 1 · Ayo Membilang sampai dengan 50',
        summary:
          'Membilang banyak benda berkelompok per sepuluhan, membaca dan menulis lambang serta nama bilangan sampai 50, menentukan nilai tempat puluhan dan satuan, membandingkan, serta mengurutkan bilangan.',
        keyConcepts: [
          'Membilang berkelompok 10-an: setiap 1 ikatan puluhan berisi 10 benda. Contoh: 3 ikatan puluhan + 7 satuan = 30 + 7 = 37 (tiga puluh tujuh).',
          'Membaca dan menulis bilangan dua angka: 46 dibaca empat puluh enam (bukan enam puluh empat). Bilangan 50 dibaca lima puluh.',
          'Nilai tempat pada bilangan dua angka (misal 42): angka 4 di sebelah kiri menempati tempat puluhan (nilainya 40); angka 2 di sebelah kanan menempati tempat satuan (nilainya 2).',
          'Bentuk penjumlahan panjang nilai tempat: 39 = 3 puluhan + 9 satuan = 30 + 9.',
          'Membandingkan banyak benda/bilangan: gunakan kata "lebih dari" (>), "kurang dari" (<), atau "sama banyak dengan" (=). Contoh: 45 > 42 dan 28 < 34.',
        ],
        rulesAndFormulas: [
          'Cara membandingkan 2 bilangan: bandingkan angka PULUHAN terlebih dahulu; jika angka puluhannya sama, barulah bandingkan angka SATUAN.',
          'Urut maju dari 35 (+1 tiap langkah): 36, 37, 38. Mengurutkan dari terbesar ke terkecil: dahulukan angka puluhan paling besar (41, 39, 27, 23).',
        ],
        thinkingPattern:
          'Mulut simbol ">" selalu terbuka menghadap bilangan yang lebih besar! Selalu cek nilai tempat puluhan terlebih dahulu sebelum melihat satuannya.',
      },
      {
        id: 'mtk-bab-2',
        title: 'Bab 2 · Penjumlahan dan Pengurangan',
        summary:
          'Menyelesaikan penjumlahan dan pengurangan memakai cara hitung maju, pasangan bilangan 10 (number bonds), cara bersusun puluhan-satuan, mencari selisih, serta soal cerita dua langkah.',
        keyConcepts: [
          'Hitung maju dari bilangan terbesar: 12 + 6 = 18; 9 + 8 = 17.',
          'Pasangan bilangan 10 (number bonds): pasangan angka 4 agar jumlahnya tepat 10 adalah 6 (karena 4 + 6 = 10). Pasangan lain: 1+9, 2+8, 3+7, 5+5.',
          'Penjumlahan dan pengurangan cara bersusun: tuliskan bilangan sejajar ke bawah, satuan lurus dengan satuan dan puluhan lurus dengan puluhan. Hitung mulai dari kolom SATUAN di sebelah kanan dulu, baru kolom PULUHAN! Contoh: 24 + 15 -> satuan (4+5=9), puluhan (2+1=3) = 39. Jika satuan >= 10 (misal 18 + 15), simpan 1 puluhan ke atas kolom puluhan.',
          'Mencari sisa, bagian yang belum diketahui, atau selisih (berapa kurangnya): kurangkan bilangan yang lebih besar dengan bilangan yang lebih kecil (8 - 5 = 3; 19 - 7 = 12; 16 - 11 = 5).',
          'Operasi hitung campuran sesuai urutan cerita: kerjakan urut dari kiri ke kanan (20 - 11 + 3 = 9 + 3 = 12).',
        ],
        rulesAndFormulas: [
          'Kata kunci (+): membeli lagi, menerima tambahan, digabung, jumlah seluruhnya.',
          'Kata kunci (-): diberikan, dimakan, pecah, tersisa, selisih, berapa kurangnya.',
          'Aturan bersusun: sejajarkan Satuan-Satuan dan Puluhan-Puluhan, hitung dari KANAN (satuan) dulu!',
        ],
        thinkingPattern:
          'Pada soal bersusun, jangan pernah menjumlahkan dari puluhan sebelah kiri dulu—selalu mulai dari satuan sebelah kanan! Pada soal cerita, tandai kata bertambah (+) atau berkurang (-) tiap kalimat.',
      },
      {
        id: 'mtk-bab-3',
        title: 'Bab 3 · Bentuk di Sekitar Kita (Bangun Datar & Bangun Ruang)',
        summary:
          'Membedakan bangun segi banyak dan bentuk lengkung, memahami sifat sisi-sudut-titik sudut bangun datar, menyusun-mengurai bangun datar, serta mengenali bangun ruang 3D di sekitar kita.',
        keyConcepts: [
          'Segi banyak adalah bangun datar tertutup yang seluruh sisinya berupa garis lurus (minimal 3 sisi). Segitiga punya 3 sisi dan 3 titik sudut; persegi punya 4 sisi sama panjang dan 4 sudut siku-siku; persegi panjang punya 4 sisi (2 pasang sisi berhadapan sama panjang) dan 4 sudut siku-siku.',
          'Lingkaran (seperti permukaan jam dinding bulat) dibatasi garis lengkung sehingga BUKAN bangun segi banyak.',
          'Menyusun dan mengurai bentuk: 2 segitiga siku-siku sama besar yang digabung pada sisi miringnya membentuk bangun segi empat; memotong persegi panjang melalui garis diagonal menghasilkan 2 segitiga siku-siku sama besar.',
          'Perbedaan Bangun Datar vs Bangun Ruang: Bangun datar (2D) berbentuk datar hanya memiliki panjang dan lebar; Bangun ruang (3D) memiliki panjang, lebar, tinggi, serta isi/volume di dalamnya.',
          'Ciri bangun ruang di sekitar kita: Kubus (6 sisi persegi sama besar, misal dadu & rubik); Balok (sisi persegi panjang, misal kotak pasta gigi); Tabung (alas & tutup lingkaran dengan selimut lengkung, misal kaleng susu); Kerucut (alas lingkaran & puncak lancip, misal topi pesta); Bola (seluruh permukaan melengkung, misal bola sepak).',
        ],
        rulesAndFormulas: [
          'Ciri cepat 3D: 6 sisi persegi sama = Kubus · Sisi persegi panjang = Balok · Alas & tutup lingkaran = Tabung · Alas lingkaran & puncak lancip = Kerucut · Seluruh permukaan lengkung = Bola.',
        ],
        thinkingPattern:
          'Periksa dulu apakah bendanya datar tipis (2D) atau memiliki isi/volume (3D). Untuk segi banyak, pastikan semua tepinya garis lurus tanpa garis lengkung!',
      },
      {
        id: 'mtk-bab-4',
        title: 'Bab 4 · Posisi Benda dan Pola di Sekitar Kita',
        summary:
          'Menentukan letak benda (di atas, di bawah, di depan, di belakang, di kanan, di kiri) secara relatif serta melengkapi pola berulang pada warna, bangun datar, gerak, bunyi, dan bilangan.',
        keyConcepts: [
          'Kosakata posisi benda: di atas, di bawah, di depan, di belakang, di sebelah kanan, dan di sebelah kiri. Posisi selalu berpasangan dua arah: jika buku ada di atas meja, maka meja berada di bawah buku.',
          'Menentukan posisi sebelah kanan dan kiri pada sebuah gambar datar mengikuti tangan kanan dan tangan kiri pembaca yang melihat gambar.',
          'Pola berulang warna & bentuk: kelompok inti yang diulang terus dengan urutan tetap, misal (merah-kuning-biru) atau (lingkaran-segitiga-persegi).',
          'Pola berulang gerak, bunyi & bilangan: pola gerak senam (tepuk tangan-hentak kaki-lompat), pola suara perkusi (prok-prok-duk), serta pola bilangan meloncat teratur (+2 setiap langkah: 12, 14, 16, 18, 20).',
        ],
        rulesAndFormulas: [
          'Trik pola berulang: lingkari 1 kelompok pola inti dari awal hingga sebelum mengulang lagi, lalu lihat urutan ke-berapa yang hilang! Untuk pola bilangan, cari selisih antarangka berdekatan.',
        ],
        thinkingPattern:
          'Untuk pola warna/bentuk/gerak, temukan 1 paket pengulangannya (misal isi 3 barang). Untuk pola bilangan, cek selisihnya apakah bertambah tetap (+2, +5, atau +10).',
      },
    ],
    sources: [
      {
        title: 'Buku Matematika untuk SD/MI Kelas II Kurikulum Merdeka (Dara Retno Wulan & Rasfaniwaty)',
        publisher: 'Kemendikdasmen RI (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Portal Numerasi Kelas Awal Rumah Pendidikan',
        publisher: 'Kemendikdasmen RI',
        url: 'https://rumah.pendidikan.go.id/',
      },
      {
        title: 'Konsep Bangun Datar & Segi Banyak',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Bangun_datar',
      },
      {
        title: 'Mengenal Bangun Ruang Kubus, Balok, Tabung & Kerucut',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Bangun_ruang',
      },
    ],
  },
  {
    subjectId: 'pai',
    overview:
      'Buku Pendidikan Agama Islam dan Budi Pekerti Kelas 2 SD Kurikulum Merdeka (Kemendikbudristek & Kemenag RI): Bab 1 Ayo Belajar Al-Qur’an, Bab 2 Mari Mengenal Allah Swt., Bab 3 Ayo Berperilaku Terpuji, Bab 4 Alhamdulillah Aku Bisa Salat, dan Bab 5 Asyiknya Belajar Kisah Nabi Nuh a.s.',
    chapters: [
      {
        id: 'pai-bab-1',
        title: 'Bab 1 · Ayo Belajar Al-Qur’an (Surah An-Nas & Makharijul Huruf)',
        summary:
          'Memahami pesan pokok Surah An-Nas sebagai doa perlindungan diri dari bisikan jin dan manusia, mengenal 5 kelompok makharijul huruf, serta menyambung huruf hijaiah.',
        keyConcepts: [
          'Surah An-Nas artinya "manusia", merupakan surah ke-114 (penutup Al-Qur’an), terdiri atas 6 ayat, dan termasuk surah Makkiyah (turun di Kota Makkah sebelum hijrah).',
          'Pesan pokok Surah An-Nas: memohon perlindungan hanya kepada Allah Swt. dari kejahatan bisikan setan yang bersembunyi (Min syarril-waswaasil-khannaas), baik dari golongan jin maupun manusia.',
          'Surah Al-Falaq dan Surah An-Nas disebut Al-Mu’awwidzatain (dua surah perlindungan diri) yang dianjurkan dibaca setiap pagi, petang, dan sebelum tidur.',
          'Lima kelompok Makharijul Huruf (tempat keluar bunyi huruf): (1) Al-Jauf = rongga mulut (huruf mad: ا و ي); (2) Al-Halq = tenggorokan (ء هـ ع ح غ خ); (3) Al-Lisan = lidah (ت ث ج د ذ ر ز س ش ص ض ط ظ ق ك ل ن); (4) Asy-Syafatain = dua bibir (ب م و ف); (5) Al-Khaisyum = pangkal hidung (bacaan dengung/ghunnah).',
          'Menyambung huruf: potongan huruf بَ خِ لَ (bakhila) semuanya dapat disambung kanan-kiri menjadi بَخِلَ.',
        ],
        rulesAndFormulas: [
          '5 Makhraj Utama: Al-Jauf (Rongga Mulut) · Al-Halq (Tenggorokan) · Al-Lisan (Lidah) · Asy-Syafatain (Dua Bibir: ب م و ف) · Al-Khaisyum (Pangkal Hidung).',
        ],
        thinkingPattern:
          'Lafalkan huruf Arabnya sambil rasakan organ mulut yang bergetar: dua bibir merapat (ب م) = Asy-Syafatain; tenggorokan (ء هـ ع ح غ خ) = Al-Halq; ujung/tengah/pangkal lidah = Al-Lisan!',
      },
      {
        id: 'pai-bab-2',
        title: 'Bab 2 · Mari Mengenal Allah Swt. (Empat Asmaulhusna)',
        summary:
          'Memahami arti, bukti kebesaran Allah Swt. di alam semesta, serta perilaku nyata siswa kelas 2 untuk meneladani 4 Asmaulhusna: Al-Hafiiz, Al-Waliy, Al-‘Aliim, dan Al-Khabiir.',
        keyConcepts: [
          'Allah Swt. memiliki 99 nama baik yang indah yang disebut Asmaulhusna.',
          'Al-Hafiiz (Allah Maha Memelihara): buktinya peredaran matahari, bulan, dan bumi tetap teratur pada orbitnya tanpa bertabrakan. Diteladani dengan merawat tanaman serta menjaga kebersihan kelas dan rumah.',
          'Al-Waliy (Allah Maha Melindungi): diteladani dengan selalu berdoa memohon keselamatan kepada Allah Swt. saat hujan lebat atau menghadapi bahaya serta menolong sesama.',
          'Al-‘Aliim (Allah Maha Mengetahui): Allah mengetahui perbuatan tampak maupun rahasia. Diteladani dengan rajin belajar dan bersikap jujur tidak menyontek saat ujian walau guru tidak melihat.',
          'Al-Khabiir (Allah Maha Teliti / Waspada): diteladani dengan mengerjakan tugas cermat dan memeriksa kembali seluruh jawaban ujian sebelum dikumpulkan.',
        ],
        rulesAndFormulas: [
          'Pasangan arti 4 Asmaulhusna Kelas 2: Al-Hafiiz = Maha Memelihara · Al-Waliy = Maha Melindungi · Al-‘Aliim = Maha Mengetahui · Al-Khabiir = Maha Teliti.',
        ],
        thinkingPattern:
          'Hubungkan perilaku cerita dengan kata kuncinya: merawat alam = Memelihara (Al-Hafiiz); minta aman = Melindungi (Al-Waliy); tidak menyontek = Mengetahui (Al-‘Aliim); cek ulang tugas = Teliti (Al-Khabiir).',
      },
      {
        id: 'pai-bab-3',
        title: 'Bab 3 · Ayo Berperilaku Terpuji',
        summary:
          'Membiasakan akhlak mulia dalam keluarga dan pergaulan sekolah: kasih sayang kepada keluarga dan teman, empati, bertutur kata lembut, berani meminta maaf dan memaafkan, serta kejujuran.',
        keyConcepts: [
          'Kasih sayang kepada keluarga: berpamitan, mencium tangan, mengucap salam ramah kepada ayah-ibu, serta membantu pekerjaan ringan di rumah.',
          'Kasih sayang kepada teman sebaya: bermain dan belajar rukun tanpa membeda-bedakan suku atau warna kulit.',
          'Empati: ikut merasakan kesedihan orang lain dan tergerak menolong, seperti menjenguk serta mendoakan teman yang sedang sakit agar lekas sembuh.',
          'Bertutur kata lembut: berbicara ramah dan santun agar tidak menyinggung perasaan atau menyakiti hati teman, serta berani meminta maaf jika melakukan kesalahan dan ikhlas memaafkan.',
          'Jujur (amanah): mengembalikan uang atau barang temuan di sekolah kepada guru piket; hikmahnya dipercaya orang lain, hati tenang, dan disayang Allah Swt.',
        ],
        rulesAndFormulas: [
          'Akhlak mahmudah (terpuji): menjaga hati sesama (empati & tutur kata lembut), berani minta maaf, dan jujur dalam amanah.',
        ],
        thinkingPattern:
          'Cocokkan sikap pada soal cerita: merasakan sedih & menjenguk teman sakit = Empati; mengembalikan barang temuan = Jujur; pamit cium tangan orang tua = Kasih sayang keluarga.',
      },
      {
        id: 'pai-bab-4',
        title: 'Bab 4 · Alhamdulillah, Aku Bisa Salat',
        summary:
          'Memahami panggilan azan, syarat sah muazin, iqamah, syarat sah salat dan arah kiblat, ketentuan 17 rakaat salat fardu, serta gerakan rukun salat dengan tuma’ninah.',
        keyConcepts: [
          'Azan adalah seruan pemberitahuan bahwa waktu salat fardu telah tiba. Orang yang mengumandangkan azan disebut muazin, sedangkan yang mendengarkan disebut mustami’. Syarat sah muazin: beragama Islam, berakal sehat, mumayiz/balig, dan laki-laki.',
          'Bacaan tambahan khusus azan Subuh setelah "Hayya ‘alal-falah": "Ash-shalatu khairum minan-naum" artinya salat itu lebih baik daripada tidur.',
          'Iqamah dikumandangkan oleh bilal sebagai tanda bahwa salat berjamaah akan segera dimulai dan jemaah merapikan saf.',
          'Syarat sah salat: suci badan, pakaian, dan tempat dari hadas/najis; menutup aurat; sudah masuk waktu salat; serta menghadap kiblat (Kakbah di Masjidil Haram, Makkah).',
          'Tuma’ninah adalah diam berhenti sejenak dengan tenang dan tertib saat rukuk, i’tidal, sujud, dan duduk di antara dua sujud (tidak tergesa-gesa).',
        ],
        rulesAndFormulas: [
          '5 Salat Fardu (Total 17 Rakaat): Subuh (2 rakaat, fajar) + Zuhur (4 rakaat, siang) + Asar (4 rakaat, sore) + Magrib (3 rakaat, matahari terbenam hingga hilangnya mega merah) + Isya (4 rakaat, malam).',
        ],
        thinkingPattern:
          'Bedakan Azan (tanda masuk waktu) vs Iqamah (tanda salat segera dimulai). Hafalkan urutan rakaat salat 2-4-4-3-4 dan arti bacaan Subuh "salat lebih baik daripada tidur".',
      },
      {
        id: 'pai-bab-5',
        title: 'Bab 5 · Asyiknya Belajar Kisah Nabi Nuh a.s.',
        summary:
          'Meneladani kesabaran, kerja keras, dan keteguhan iman Nabi Nuh a.s. sebagai rasul pertama yang berdakwah kepada kaum Bani Rasib serta hikmah peristiwa banjir besar.',
        keyConcepts: [
          'Nabi Nuh a.s. (putra Lamik) adalah nabi keturunan setelah Nabi Adam a.s. dan Nabi Idris a.s., serta merupakan RASUL PERTAMA yang diutus Allah Swt. untuk mengajak kaum Bani Rasib meninggalkan penyembahan berhala.',
          'Nabi Nuh a.s. diberi gelar Rasul Ulul Azmi karena keteguhan hati, kesabaran, dan ketabahan luar biasa selama 950 tahun berdakwah meski sering diejek kaumnya.',
          'Membuat bahtera (kapal besar) di atas bukit bersama pengikutnya menunjukkan sifat kerja keras dan ketaatan penuh kepada perintah Allah Swt., serta menyelamatkan pengikut beriman dan hewan berpasang-pasangan.',
          'Putra kandung Nabi Nuh a.s. yang durhaka, menolak naik ke dalam bahtera, dan akhirnya tenggelam bersama kaum kafir bernama Kan’an.',
          'Meneladani kesabaran Nabi Nuh a.s. di sekolah: tidak mudah marah atau membalas ketika diejek teman dan tetap tekun berbuat baik.',
        ],
        rulesAndFormulas: [
          '5 Rasul Ulul Azmi (Nabi dengan ketabahan luar biasa): Nabi Nuh a.s., Nabi Ibrahim a.s., Nabi Musa a.s., Nabi Isa a.s., dan Nabi Muhammad saw.',
        ],
        thinkingPattern:
          'Ingat tokoh & peristiwa Bab 5: Kaum = Bani Rasib, Putra yang durhaka = Kan’an, Gelar = Rasul Ulul Azmi, Dakwah = 950 tahun dengan penuh kesabaran dan kerja keras.',
      },
    ],
    sources: [
      {
        title: 'Buku Pendidikan Agama Islam dan Budi Pekerti SD Kelas II Kurikulum Merdeka',
        publisher: 'Kemendikdasmen RI (SIBI) & Kemenag RI',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Surah An-Nas & Terjemahan Resmi Bahasa Indonesia',
        publisher: 'Al-Qur’an Digital Kementerian Agama RI',
        url: 'https://quran.kemenag.go.id/',
      },
      {
        title: 'Daftar 99 Asmaulhusna & Artinya',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Asmaulhusna',
      },
      {
        title: 'Ketentuan Azan, Iqamah & Rukun Salat Fardu',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Salat',
      },
    ],
  },
  {
    subjectId: 'pjok',
    overview:
      'Buku Panduan Guru PJOK Kelas 2 SD Kurikulum Merdeka (Kemendikbudristek): Unit 1 Gerak Dasar Lokomotor, Unit 2 Gerak Dasar Nonlokomotor, Unit 3 Gerak Manipulatif & Fair Play, serta Unit 4 Kebugaran Jasmani (Kecepatan, Kelentukan, dan Keseimbangan).',
    chapters: [
      {
        id: 'pjok-bab-1',
        title: 'Unit 1 · Aktivitas Pola Gerak Dasar Lokomotor',
        summary:
          'Gerak lokomotor adalah gerak seluruh tubuh berpindah dari satu tempat ke tempat lain seperti berjalan, berlari lurus maupun zig-zag, melompat, meloncat, dan merangkak.',
        keyConcepts: [
          'Ciri utama gerak lokomotor: seluruh tubuh berpindah posisi dari titik A ke titik B.',
          'Perbedaan Melompat vs Meloncat: Melompat dilakukan dengan bertumpu atau menolak menggunakan SATU KAKI (contoh: lompat tali satu kaki/engklek); Meloncat dilakukan dengan bertumpu menggunakan DUA KAKI bersama-sama (contoh: loncat katak).',
          'Variasi berjalan dan berlari: berjalan jinjit ke depan, berlari cepat lurus, serta berlari zig-zag berkelok menghindari rintangan untuk melatih kelincahan.',
          'Permainan "Petualang Cilik": berlari melewati rintangan ban bekas, melompati tali rendah, dan merangkak di bawah palang termasuk gerak lokomotor.',
        ],
        rulesAndFormulas: [
          'Lokomotor = BERPINDAH tempat · Melompat = tumpuan 1 KAKI · Meloncat = tumpuan 2 KAKI.',
        ],
        thinkingPattern:
          'Bayangkan posisi kakinya: jika tubuh berpindah dari titik A ke titik B, itu gerak LOKOMOTOR! Cek jumlah kaki tumpuannya: 1 kaki = melompat; 2 kaki = meloncat.',
      },
      {
        id: 'pjok-bab-2',
        title: 'Unit 2 · Aktivitas Pola Gerak Dasar Nonlokomotor',
        summary:
          'Gerak nonlokomotor adalah gerakan menggerakkan persendian dan anggota tubuh atau menahan pose tubuh di tempat tanpa berpindah posisi.',
        keyConcepts: [
          'Contoh gerak nonlokomotor saat pemanasan: mengayun kedua lengan, meliukkan badan ke kanan dan kiri, membungkukkan badan, menekuk lutut, serta memutar kepala atau pinggang di tempat.',
          'Gerak nonlokomotor melatih kekuatan otot: gerakan mendorong dinding tembok dengan kedua tangan sambil kaki menahan di tempat, dan menarik tangan berpasangan di tempat.',
          'Permainan "Patung Ajaib": siswa bergerak bebas mengikuti irama lalu saat aba-aba berhenti langsung diam mematung menahan pose seimbang di tempat (melatih gerak nonlokomotor dan kontrol keseimbangan tubuh).',
        ],
        rulesAndFormulas: [
          'Nonlokomotor = DI TEMPAT tanpa berpindah posisi (mengayun, meliuk, membungkuk, mendorong tembok, mematung).',
        ],
        thinkingPattern:
          'Cari kata kunci "tidak berpindah tempat" atau gerakan sendi seperti mengayun, meliuk, membungkuk, memutar, atau mendorong dinding di tempat!',
      },
      {
        id: 'pjok-bab-3',
        title: 'Unit 3 · Gerak Manipulatif, Fair Play & Kolaborasi Tim',
        summary:
          'Menguasai keterampilan gerak manipulatif memainkan objek/bola serta menanamkan nilai sportivitas (fair play) dan strategi kolaborasi dalam permainan regu.',
        keyConcepts: [
          'Gerak Manipulatif: gerakan tubuh sambil memainkan atau mengendalikan benda/objek di luar tubuh, yaitu melempar bola ke kaleng (permainan "Bola Kaleng"), menangkap bola ("Menangkap Sang Pemburu"), menendang bola, memukul bola kasti, serta memantulkan/menggiring bola (dribbling).',
          'Sikap Fair Play (sportivitas): ketika menang tetap rendah hati dan tidak mengejek lawan; ketika kalah menerima dengan berlapang dada dan memberi selamat kepada pemenang; serta menaati aturan dan keputusan wasit.',
          'Strategi kolaborasi tim: permainan "Menara Gelas" (memegang tali karet kompak menyusun gelas), "Hadang / Gobak Sodor" (melatih fair play menaati garis dan kerja sama regu), "Tangkap Ekorku", bola tangan, dan kasti.',
        ],
        rulesAndFormulas: [
          'Tiga Gerak Dasar Olahraga: (1) Nonlokomotor (di tempat), (2) Lokomotor (berpindah tempat), (3) Manipulatif (memakai alat/bola).',
        ],
        thinkingPattern:
          'Jika gerakan memakai objek seperti bola, raket, atau pemukul -> Gerak Manipulatif! Untuk soal sikap olahraga, pilih jawaban rendah hati, jujur menaati aturan, dan kompak bekerja sama.',
      },
      {
        id: 'pjok-bab-4',
        title: 'Unit 4 · Kebugaran Jasmani (Kecepatan, Kelentukan & Keseimbangan)',
        summary:
          'Melatih komponen kebugaran jasmani melalui permainan kecepatan reaksi, latihan kelentukan sendi-otot agar tidak cedera, serta sikap keseimbangan statis dan dinamis.',
        keyConcepts: [
          'Kecepatan gerak & reaksi: "Batu-Gunting-Kertas" (Batu = semua jari mengepal rapat; Kertas = lima jari terbuka lebar lurus; Gunting = dua jari V), permainan "Hijau Hitam" (kecepatan mendengar aba-aba dan berlari), serta lompat tali/skipping (kecepatan dan kelincahan kaki).',
          'Kelentukan (fleksibilitas): kemampuan sendi dan otot meregang maksimal agar gerak luwes, lentur, dan terhindar dari cedera. Contoh: cium lutut (duduk selonjor lutut lurus), sikap kobra (telungkup mengangkat dada), dan sikap kayang (membusur bertumpu tangan-kaki).',
          'Keseimbangan Statis (diam seimbang di tempat): sikap bangau (berdiri 1 kaki tangan terentang), sikap pesawat terbang (berdiri 1 kaki badan membungkuk sejajar lantai), sikap huruf V (duduk mengangkat kedua kaki lurus rapat), dan sikap lilin sederhana (berbaring mengangkat kedua kaki lurus ke atas ditopang pinggang).',
          'Keseimbangan Dinamis (seimbang sambil bergerak): berjalan lurus meniti garis putih atau balok titian/bangku senam, serta berjalan jinjit lurus membawa buku di atas kepala.',
        ],
        rulesAndFormulas: [
          'Bedakan jenis keseimbangan: Statis = DIAM seimbang di tempat · Dinamis = BERGERAK seimbang (meniti / jinjit).',
          'Manfaat olahraga rutin: tubuh sehat, bugar, lincah, otot lentur tak mudah cedera, dan berkarakter sportif.',
        ],
        thinkingPattern:
          'Perhatikan kata kerja latihannya: berdiri/duduk diam menahan pose = Keseimbangan Statis; berjalan meniti/jinjit = Keseimbangan Dinamis; meregang punggung/paha (cium lutut, kobra, kayang) = Kelentukan!',
      },
    ],
    sources: [
      {
        title: 'Buku Panduan Guru PJOK Kelas II SD/MI Kurikulum Merdeka',
        publisher: 'Kemendikdasmen RI (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Portal Materi Gerak Dasar & Kebugaran Rumah Pendidikan',
        publisher: 'Kemendikdasmen RI',
        url: 'https://rumah.pendidikan.go.id/',
      },
      {
        title: 'Pengertian Pendidikan Jasmani, Gerak Dasar & Kebugaran',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Pendidikan_jasmani',
      },
    ],
  },
  {
    subjectId: 'pancasila',
    overview:
      'Buku Pendidikan Pancasila Kelas 2 SD Kurikulum Merdeka (Shofia Nurun Alanur S., Resha Hadi Sucipto, & Soeharti, Kemendikbudristek): Bab 1 Aku Patuh Aturan (di Rumah & di Sekolah), Bab 2 Lambang Garuda Pancasila & Lima Simbol, Bab 3 Aku Berperilaku Pancasila, serta Pengayaan Sejarah BPUPKI & Panitia Sembilan.',
    chapters: [
      {
        id: 'pkn-bab-1',
        title: 'Bab 1 · Aku Patuh Aturan di Rumah dan di Sekolah',
        summary:
          'Memahami pengertian aturan tertulis dan tidak tertulis, pembagian aturan di rumah (pagi, siang, sore, malam) serta tata tertib di sekolah, dan manfaat menaati aturan.',
        keyConcepts: [
          'Aturan dibuat untuk menciptakan ketertiban, kebersihan, keamanan, dan kerukunan. Aturan rumah wajib dipatuhi oleh SELURUH anggota keluarga (ayah, ibu, kakak, adik) tanpa terkecuali.',
          'Aturan Tertulis vs Aturan Tidak Tertulis: Aturan tertulis ditulis resmi di papan tata tertib dan disertai sanksi tegas bila dilanggar (contoh: tata tertib jam masuk sekolah & seragam); Aturan tidak tertulis berupa kebiasaan baik/sopan santun (contoh: berpamitan dan mencium tangan orang tua, berbicara lembut kepada kakak-adik).',
          'Aturan di Rumah sesuai waktu: Pagi (merapikan tempat tidur & melipat selimut, sarapan, berpamitan sebelum sekolah); Siang (meletakkan sepatu di rak, berganti pakaian rumah, cuci tangan sebelum makan sambil duduk tenang — bukan sambil berlari-lari); Sore (merapikan mainan kembali ke kotak setelah bermain, mandi sore); Malam (belajar pukul 19.00–20.00 lalu tidur tepat waktu agar tubuh segar dan tidak mengantuk di sekolah).',
          'Aturan di Sekolah (Tata Tertib): datang tepat waktu sebelum bel berbunyi; mengenakan seragam sekolah lengkap dan rapi (topi, dasi, ikat pinggang, sepatu hitam, kaus kaki); mengikuti upacara bendera hari Senin dengan tertib; berdoa sebelum belajar; mengangkat tangan dengan sopan sebelum bertanya kepada guru; serta melaksanakan jadwal piket kebersihan kelas.',
          'Akibat melanggar aturan: suasana menjadi kacau, hidup tidak teratur, terkena teguran/sanksi, dan mudah timbul perselisihan.',
        ],
        rulesAndFormulas: [
          'Patuh aturan rumah & sekolah -> hidup tertib, bersih, nyaman, aman, rukun. Melanggar aturan -> kacau dan timbul perselisihan.',
        ],
        thinkingPattern:
          'Cermati latar ceritanya: apakah aturan tersebut terjadi di rumah (tidur, makan, mainan, halaman rumah) atau di sekolah (seragam, bel masuk, upacara, angkat tangan, piket kelas). Bedakan juga aturan tertulis resmi vs kebiasaan sopan santun tidak tertulis!',
      },
      {
        id: 'pkn-bab-2',
        title: 'Bab 2 · Lambang Negara Garuda Pancasila & Lima Simbol Sila',
        summary:
          'Mengenal asal kata Pancasila, perancang Garuda Pancasila, arti semboyan Bhinneka Tunggal Ika, makna jumlah helai bulu kemerdekaan 17-8-1945, dan arti lima simbol pada perisai.',
        keyConcepts: [
          'Asal kata Pancasila berasal dari bahasa Sanskerta: "Panca" artinya lima, dan "Sila" artinya dasar atau asas. Jadi Pancasila berarti lima dasar negara Indonesia.',
          'Perancang lambang negara Garuda Pancasila pada tahun 1950 adalah Sultan Hamid II dari Pontianak (disempurnakan bersama Presiden Ir. Soekarno). Kepala Garuda menoleh ke sebelah kanan melambangkan kebenaran dan kebaikan.',
          'Semboyan pada pita putih yang dicengkeram kedua kaki Garuda bertuliskan "Bhinneka Tunggal Ika" (berasal dari Kitab Sutasoma karya Mpu Tantular), artinya "Berbeda-beda tetapi tetap satu jua."',
          'Perisai di dada burung Garuda melambangkan perjuangan, pertahanan, dan perlindungan diri bangsa Indonesia.',
          'Jumlah helai bulu Garuda melambangkan tanggal Proklamasi Kemerdekaan 17 Agustus 1945: sayap kanan dan kiri masing-masing = 17 helai (tanggal 17); bulu ekor = 8 helai (bulan ke-8 Agustus); bulu pangkal ekor = 19 helai & bulu leher = 45 helai (tahun 1945).',
        ],
        rulesAndFormulas: [
          '5 Simbol Sila Pancasila: (1) Bintang Emas = Ketuhanan Yang Maha Esa · (2) Rantai Emas (mata rantai persegi = laki-laki & lingkaran = perempuan saling berkaitan, melambangkan manusia saling membantu) = Kemanusiaan yang Adil dan Beradab · (3) Pohon Beringin (kokoh & rindang) = Persatuan Indonesia · (4) Kepala Banteng (suka berkumpul) = Kerakyatan/Musyawarah · (5) Padi dan Kapas (pangan & sandang) = Keadilan Sosial.',
        ],
        thinkingPattern:
          'Ingat arti Sanskerta Panca (5) + Sila (dasar), urutan bulu 17-8-1945 (sayap 17, ekor 8, pangkal ekor 19, leher 45), dan pasangan bentuk mata rantai persegi (laki-laki) & lingkaran (perempuan)!',
      },
      {
        id: 'pkn-bab-3',
        title: 'Bab 3 · Aku Berperilaku Pancasila di Sekolah dan Rumah',
        summary:
          'Menerapkan nilai-nilai luhur sila pertama hingga sila kelima Pancasila secara nyata dalam pergaulan di sekolah, rumah, dan lingkungan masyarakat.',
        keyConcepts: [
          'Pengamalan Sila ke-1 (Bintang): berdoa sebelum belajar dan sebelum makan menurut agama masing-masing, serta menghormati dan tidak mengganggu teman berbeda agama yang sedang beribadah.',
          'Pengamalan Sila ke-2 (Rantai Emas): bersikap peduli menolong teman yang terjatuh dan mengantarkannya ke ruang UKS (kasih sayang antarsesama manusia).',
          'Pengamalan Sila ke-3 (Pohon Beringin): bergotong royong piket membersihkan ruang kelas bersama-sama tanpa membeda-bedakan suku maupun budaya teman.',
          'Pengamalan Sila ke-4 (Kepala Banteng): bermusyawarah dengan tertib untuk memilih ketua kelas dan menyusun jadwal piket serta menghargai pendapat teman.',
          'Pengamalan Sila ke-5 (Padi dan Kapas): hidup hemat dan rajin menabung di celengan (bila boros tidak punya tabungan masa depan), serta bersikap adil membagi kue kepada adik dan kakak.',
        ],
        rulesAndFormulas: [
          'Pasangan cepat pengamalan: Doa/toleransi agama = Sila 1 · Tolong teman jatuh = Sila 2 · Piket bersama/persatuan = Sila 3 · Musyawarah = Sila 4 · Hemat menabung/adil berbagi = Sila 5.',
        ],
        thinkingPattern:
          'Temukan kata kunci tindakannya: ibadah/doa -> Sila 1; menolong sesama -> Sila 2; kerja sama persatuan -> Sila 3; musyawarah mufakat -> Sila 4; menabung/adil -> Sila 5.',
      },
      {
        id: 'pkn-bab-4',
        title: 'Bab 4 · Pengayaan: Tokoh Perumus Dasar Negara & Panitia Sembilan',
        summary:
          'Mengenal para tokoh pendiri bangsa dalam sidang BPUPKI (29 Mei–1 Juni 1945) serta susunan anggota Panitia Sembilan perumus Piagam Jakarta.',
        keyConcepts: [
          'Tiga tokoh pendiri bangsa yang mengusulkan rumusan dasar negara dalam sidang pertama BPUPKI (29 Mei – 1 Juni 1945): Mr. Moh. Yamin, Prof. Dr. Soepomo, dan Ir. Soekarno.',
          'Drs. Mohammad Hatta adalah Wakil Ketua Panitia Sembilan sekaligus Wakil Presiden RI pertama (khas berkacamata bulat dan peci hitam).',
          'Sembilan tokoh anggota Panitia Sembilan perumus Piagam Jakarta (22 Juni 1945): Ir. Soekarno (Ketua), Drs. Mohammad Hatta (Wakil Ketua), Mr. A.A. Maramis, Abikoesno Tjokrosoejoso, Abdul Kahar Muzakir, H. Agus Salim, Mr. Achmad Soebardjo, K.H. Wahid Hasyim, dan Mr. Moh. Yamin.',
        ],
        rulesAndFormulas: [
          'Jangan tertukar tahun & tugas tokoh: Perumus dasar negara di BPUPKI (1945) = Moh. Yamin, Soepomo, Ir. Soekarno. Perancang lambang Garuda Pancasila (1950) = Sultan Hamid II.',
        ],
        thinkingPattern:
          'Ingat urutan pengusul BPUPKI: Moh. Yamin (29 Mei), Soepomo (31 Mei), Ir. Soekarno (1 Juni). Tokoh ulama di Panitia Sembilan: K.H. Wahid Hasyim & Abdul Kahar Muzakir.',
      },
    ],
    sources: [
      {
        title: 'Buku Pendidikan Pancasila untuk SD/MI Kelas II (Shofia Nurun Alanur S., dkk.)',
        publisher: 'Kemendikdasmen RI (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Lambang Negara Garuda Pancasila & Makna Helai Bulu',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Garuda_Pancasila',
      },
      {
        title: 'Dasar Negara Pancasila & Lima Sila',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Pancasila',
      },
      {
        title: 'Sejarah Sidang BPUPKI & Panitia Sembilan',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/BPUPKI',
      },
    ],
  },
  {
    subjectId: 'seni-rupa',
    overview:
      'Buku Panduan Guru Seni Rupa Kelas 2 SD Kurikulum Merdeka (Rizki Raindriati & Della Naradika, Kemendikbudristek): Unit 1 Garis & Bidang, Unit 2 Teori Warna, Unit 3 Karya 2D-3D, Apresiasi, Alat-Bahan & Tekstur, serta Unit 4 Teknik Dussel, Frottage, Kolase, Cubit, dan Pilin.',
    chapters: [
      {
        id: 'sr-bab-1',
        title: 'Unit 1 · Eksplorasi Garis dan Bidang',
        summary:
          'Mengenal arah garis (vertikal, horizontal, diagonal, zig-zag, lengkung), garis tepi luar (kontur), serta membedakan bidang organis (alami) dan bidang geometris (beraturan).',
        keyConcepts: [
          'Arah garis: Vertikal = tegak lurus berdiri (|) seperti batang pohon kelapa; Horizontal = mendatar ke samping (—) seperti tepi meja; Diagonal = miring ke samping (/).',
          'Motif garis pada huruf alfabet: huruf bergaris zig-zag patah tajam = N dan Z; huruf bergaris lengkung = C dan D (mudah dikembangkan menjadi gambar bulan sabit).',
          'Kontur (outline): garis paling luar yang membatasi bentuk suatu objek gambar sehingga wujud benda tampak jelas dan tegas.',
          'Bidang organis (alami, bebas tidak beraturan): bentuk gumpalan awan, daun pohon, buah, dan genangan air.',
          'Bidang geometris (beraturan dan terukur): segitiga (mudah dikembangkan menjadi pohon cemara atau atap), persegi panjang, dan lingkaran.',
        ],
        rulesAndFormulas: [
          'Vertikal = tegak (|) · Horizontal = datar (—) · Diagonal = miring (/) · Kontur = garis tepi luar gambar.',
        ],
        thinkingPattern:
          'Pasangkan benda alam yang tepinya bebas melengkung (awan, daun) dengan "Bidang Organis", dan bentuk terukur penggaris/jangka (segitiga, persegi) dengan "Bidang Geometris"!',
      },
      {
        id: 'sr-bab-2',
        title: 'Unit 2 · Teori Warna (Primer, Sekunder, Netral & Kesan Warna)',
        summary:
          'Memahami warna pokok (primer), hasil pencampuran seimbang menjadi warna sekunder, warna netral akromatik, serta pengelompokan kesan warna panas dan warna dingin.',
        keyConcepts: [
          'Warna Primer (warna pokok yang tidak bisa dibuat dari campuran warna lain): Merah, Kuning, dan Biru ("Me-Ku-Bi").',
          'Warna Sekunder (hasil campuran 2 warna primer sama banyak 1:1): Biru + Kuning = Hijau · Merah + Kuning = Oranye (Jingga) · Merah + Biru = Ungu.',
          'Putih dan Hitam BUKAN warna primer atau sekunder, melainkan warna NETRAL (akromatik) untuk mengatur kesan terang dan gelap.',
          'Kesan suhu warna: Warna Panas (merah, oranye, kuning) memberi kesan hangat, cerah, dan bersemangat seperti matahari/api; Warna Dingin (biru, hijau, ungu) memberi kesan sejuk dan tenang seperti air/daun.',
        ],
        rulesAndFormulas: [
          'Rumus Warna Sekunder: Biru + Kuning = Hijau · Merah + Kuning = Oranye · Merah + Biru = Ungu.',
        ],
        thinkingPattern:
          'Ingat 3 warna primer "Me-Ku-Bi" (Merah, Kuning, Biru). Putih dan hitam selalu diingat sebagai warna netral!',
      },
      {
        id: 'sr-bab-3',
        title: 'Unit 3 · Karya 2D & 3D, Apresiasi, Ide ATM, Alat & Pewarna',
        summary:
          'Membedakan karya dua dimensi, tiga dimensi (origami & daur ulang), dan seni terapan; menggali ide lewat ATM; memberi apresiasi santun; serta mengenal alat, bahan, dan jenis pewarna.',
        keyConcepts: [
          'Karya 2 Dimensi (lukisan, poster, gambar di kertas): berbentuk datar, hanya memiliki panjang dan lebar, dan hanya dapat dilihat dari arah depan.',
          'Karya 3 Dimensi (kertas lipat/origami bentuk burung, rakitan kardus/botol daur ulang, gerabah tanah liat): memiliki panjang, lebar, tinggi/volume, serta dapat dilihat dari segala arah.',
          'Seni Rupa Terapan: karya seni yang indah sekaligus memiliki fungsi pakai dalam kehidupan sehari-hari (piring keramik, tas anyaman, kursi ukir).',
          'Tujuan utama berkarya seni rupa: sarana mengekspresikan diri, perasaan, pikiran, dan imajinasi. Apresiasi seni = mengamati dan menilai karya teman dengan komentar sopan serta memuji kelebihannya.',
          'Teknik ATM (Amati, Tiru, Modifikasi): cara menggali ide baru yang kreatif dari karya yang sudah ada.',
        ],
        rulesAndFormulas: [
          'Alat (tahan lama, tidak habis dipakai): pensil grafit (mudah dihapus), penghapus, kuas, gunting, palet, penggaris. Bahan (habis dipakai): kertas, lem, cat, tanah liat.',
          'Pewarna Kering (tanpa air): pensil warna, krayon, pastel minyak. Pewarna Basah: cat air, cat poster, cat akrilik.',
        ],
        thinkingPattern:
          'Cek apakah benda tipis datar (2D) atau bervolume punya tinggi & bisa diputar dilihat dari samping/belakang (3D seperti origami & patung)! Bedakan juga Alat (tahan lama) vs Bahan (habis dipakai).',
      },
      {
        id: 'sr-bab-4',
        title: 'Unit 4 · Tekstur, Bahan Lunak & Teknik Berkarya (Dussel, Frottage, Kolase, Cubit, Pilin)',
        summary:
          'Mengenal tekstur permukaan halus/kasar dan teknik cetak gosok (frottage), bahan lunak alami-buatan, teknik dussel/hapus arsir, kolase vs mozaik, serta teknik cubit dan pilin tanah liat.',
        keyConcepts: [
          'Tekstur permukaan benda: Tekstur halus (licin/rata saat diraba, misal kaca jendela dan kertas HVS) dan Tekstur kasar (tidak rata/berbenjol saat diraba, misal kulit batang kayu, batu bata, dan permukaan daun jambu).',
          'Teknik Usap Abur / Gosok Tekstur (Frottage): meletakkan selembar kertas di atas permukaan bertekstur (uang koin logam atau tulang daun) lalu menggosoknya dengan pensil/krayon mendatar hingga pola teksturnya tercetak jelas pada kertas.',
          'Playdough buatan sendiri memakai tepung terigu, garam, air, pewarna makanan, dan minyak goreng (membuat adonan lentur dan menolak air agar tidak lengket). Bahan lunak alami dari alam: tanah liat.',
          'Teknik Dussel (gosok bayangan): menggosokkan goresan pensil/krayon memakai jari, kapas, atau tisu untuk menghasilkan gradasi bayangan gelap-terang yang halus. Menggambar memakai ujung penghapus di atas bidang arsiran pensil bekerja persis seperti menggambar memakai jari di kaca jendela berdebu.',
          'Kolase vs Mozaik: Kolase menempelkan aneka bahan berbeda jenis (daun kering, biji-bijian, kapas, kain perca) pada satu pola; Mozaik menempelkan kepingan bahan sejenis (potongan keramik atau kertas kecil sejenis).',
        ],
        rulesAndFormulas: [
          'Teknik membentuk tanah liat 3D: (1) Teknik Cubit / Pijat (pinching) = menjepit & menekan dengan ibu jari dan jari telunjuk; (2) Teknik Pilin (coiling) = memelintir tanah liat memanjang seperti tali bertingkat.',
        ],
        thinkingPattern:
          'Pasangkan kata kerja tekniknya: gosok di atas koin/daun = Frottage; gosok arsir halus = Dussel; tempel aneka bahan berbeda = Kolase; jepit jempol-telunjuk = Cubit (pinching); pelintir seperti tali = Pilin (coiling)!',
      },
    ],
    sources: [
      {
        title: 'Buku Panduan Guru Seni Rupa untuk SD/MI Kelas II (Rizki Raindriati & Della Naradika)',
        publisher: 'Kemendikdasmen RI (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Pengertian, Unsur & Cabang Seni Rupa',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Seni_rupa',
      },
      {
        title: 'Teori Warna Primer, Sekunder & Pencampurannya',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Warna_primer',
      },
      {
        title: 'Teknik Karya Seni Rupa Kolase',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Kolase',
      },
    ],
  },
  {
    subjectId: 'bahasa-inggris',
    overview:
      'Buku Bahasa Inggris Kelas 2 SD Kurikulum Merdeka ("My Next Words Grade 2", EYLC Team, Kemendikbudristek): Unit 1 Do You Like Apple?, Unit 2 My Father Likes Watermelon, Unit 3–4 Things in the Classroom & Numbers 11–20, serta Unit 5–6 Prepositions & My Family.',
    chapters: [
      {
        id: 'bing-bab-1',
        title: 'Unit 1 · Do You Like Apple? (Fruits & Asking Preferences)',
        summary:
          'Mengenal kosakata buah-buahan bersama tokoh buku paket (Cici, Aisyah, Made, Joshua) serta bertanya jawab kesukaan memakai pola "Do you like ...?" dan kalimat menyusun kata.',
        keyConcepts: [
          'Kosakata buah wajib hafal: apple (apel), banana (pisang), orange (jeruk), mango (mangga), papaya (pepaya), watermelon (semangka), strawberry (stroberi), grapes (anggur), pineapple (nanas), avocado (alpukat), pear (pir), dan snakefruit (salak).',
          'Menyatakan buah kesukaan diri sendiri: "I like banana." atau "I like strawberries."',
          'Menanyakan kesukaan teman: "Do you like an apple, Made?" atau "What fruit do you like, Lia?"',
          'Membedakan jenis pertanyaan pendek: pertanyaan kesukaan "Do you like mango?" dijawab "Yes, I do." / "No, I don’t."; sedangkan pertanyaan nama benda "Is it a ruler?" dijawab "Yes, it is." / "No, it isn’t."',
        ],
        rulesAndFormulas: [
          'Jawaban setuju (suka): "Yes, I do."',
          'Jawaban menolak sopan (tidak suka): "No, I don’t." (don’t = do not). Contoh: "No, I don’t. I like mango."',
        ],
        thinkingPattern:
          'Perhatikan kata pertama pada kalimat tanya! Jika diawali "Do you...", maka jawaban pendeknya pasti memakai "I do / I don’t", BUKAN "I am not" atau "it is".',
      },
      {
        id: 'bing-bab-2',
        title: 'Unit 2 · My Father Likes Watermelon (Family Likes, Does & Word Order)',
        summary:
          'Menceritakan kesukaan anggota keluarga memakai subjek tunggal orang ketiga (he, she, father, mother) dengan akhiran -s pada "likes" dan kata bantu "does/doesn’t", serta menyusun kata acak menjadi kalimat benar.',
        keyConcepts: [
          'Kosakata keluarga: father (ayah), mother (ibu), grandfather (kakek), grandmother (nenek), brother (saudara laki-laki), sister (saudara perempuan), dan uncle (paman).',
          'Kalimat positif untuk subjek tunggal orang ketiga: "My father likes watermelon." / "She likes grapes and pears." (kata kerja "like" WAJIB ditambah akhiran -s menjadi "likes").',
          'Kalimat negatif orang ketiga tunggal: "My brother doesn’t like durian." (doesn’t = does not, artinya tidak suka; setelah doesn’t kata "like" kembali tanpa -s).',
          'Menyusun kata acak (rearranging words) sesuai pola Subject + Verb + Object / Preposition: "likes – banana – My mother" disusun menjadi "My mother likes banana."; "is – book – The – table – the – on" menjadi "The book is on the table."',
        ],
        rulesAndFormulas: [
          'I / You / We / They -> pakai like / do / don’t.',
          'He / She / Father / Mother / Grandfather / Grandmother -> pakai likes (kalimat positif) / does / doesn’t.',
          'Jawab "Does your grandfather like mango?": "Yes, he does." (laki-laki) atau "No, she doesn’t." (perempuan).',
        ],
        thinkingPattern:
          'Cek subjeknya dulu: ayah/kakek/paman = He (does/doesn’t); ibu/nenek/saudari = She (does/doesn’t). Saat menyusun kata acak, cari huruf kapital di awal kalimat dan subjeknya terlebih dahulu!',
      },
      {
        id: 'bing-bab-3',
        title: 'Unit 3 & 4 · Things in the Classroom & Numbers 11–20',
        summary:
          'Mengenal kosakata benda di ruang kelas, membedakan "There is" (tunggal) dan "There are" (jamak), membaca angka 11–20, serta menanyakan jumlah menggunakan "How many".',
        keyConcepts: [
          'Benda di ruang kelas: whiteboard (papan tulis putih), cupboard (lemari), bookshelf (rak buku), map (peta), chair (kursi), table/desk (meja), ruler (penggaris), eraser (penghapus karet), sharpener (rautan pensil), dan bag (tas).',
          'Angka 11–20: 11 eleven, 12 twelve, 13 thirteen, 14 fourteen, 15 fifteen, 16 sixteen, 17 seventeen, 18 eighteen, 19 nineteen, 20 twenty.',
          'Contoh soal cerita berhitung: eleven (11) + nine (9) = twenty (20).',
        ],
        rulesAndFormulas: [
          '"There is" untuk SATU benda tunggal (a/one), contoh: "There is a whiteboard." / "There is one cupboard."',
          '"There are" untuk LEBIH DARI SATU benda jamak (+ -s), contoh: "There are four rulers." / "There are seventeen pencils."',
          'Menanyakan jumlah benda dapat dihitung: "How many books are there on the bookshelf?"',
        ],
        thinkingPattern:
          'Lihat jumlah bendanya: jika 1 (a/one) gunakan "There is"; jika 2 atau lebih (four, twelve, seventeen) gunakan "There are" dan perhatikan akhiran -s pada kata bendanya!',
      },
      {
        id: 'bing-bab-4',
        title: 'Unit 5 & 6 · Prepositions (in, on, under, beside) & My Family',
        summary:
          'Menjelaskan letak benda memakai prepositions of place, memperkenalkan anggota keluarga dan profesinya, memakai kata ganti kepemilikan (my, your, his, her), serta ungkapan salam waktu.',
        keyConcepts: [
          'Kata depan tempat (Prepositions of Place): in = di dalam (in the bag/pencil case), on = di atas / menempel di permukaan (on the table / on the wall), under = di bawah (under the chair), beside = next to = di samping/di sebelah.',
          'Bacaan keluarga Aisyah: father Mr. Ahmad is a teacher (guru), mother Mrs. Fatimah is a housewife (ibu rumah tangga), sister Cici is smart (pintar) and cute (lucu/menggemaskan).',
          'Ucapan salam sesuai waktu: "Good morning" (selamat pagi, misal pukul 07.00), "Good afternoon" (siang/sore), "Good evening" (petang/malam saat bertemu), dan "Good night" (ucapan sebelum tidur).',
        ],
        rulesAndFormulas: [
          'Subject Pronouns & Possessive Adjectives: I -> my (milikku); You -> your (milikmu); Laki-laki -> He / his (miliknya laki-laki, misal Mr. Budi); Perempuan -> She / her (miliknya perempuan, misal "Her name is Mrs. Maria").',
        ],
        thinkingPattern:
          'Cocokkan posisi benda dengan letaknya: masuk dalam wadah = in; menempel permukaan/dinding = on; di kolong = under; di sebelah = beside / next to. Untuk ibu/saudari perempuan ingat "She / Her"!',
      },
    ],
    sources: [
      {
        title: 'Buku Siswa Bahasa Inggris "My Next Words Grade 2" Kurikulum Merdeka (EYLC Team)',
        publisher: 'Kemendikdasmen RI (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Portal Pembelajaran Bahasa Inggris Rumah Pendidikan',
        publisher: 'Kemendikdasmen RI',
        url: 'https://rumah.pendidikan.go.id/',
      },
      {
        title: 'Tata Bahasa Inggris Dasar (Pronoun & Preposition)',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Bahasa_Inggris',
      },
    ],
  },
  {
    subjectId: 'seni-musik',
    overview:
      'Buku Panduan Guru Seni Musik Kelas 2 SD Kurikulum Merdeka (Aton Rustandi Mulyana & Ayuthia Mayang Sari, Kemendikbudristek): Unit 1 Apresiasi Bunyi & Unsur Nada, Unit 2 Pengembangan Ritme & Birama, Unit 3 Alat Musik & Notasi Angka, serta Unit 4 Lagu Wajib, Daerah Jawa Timur & Ansambel.',
    chapters: [
      {
        id: 'sm-bab-1',
        title: 'Unit 1 · Apresiasi Bunyi Alam, Bunyi Buatan & Unsur Nada',
        summary:
          'Membedakan sumber bunyi alam dan buatan, mengenal warna bunyi (timbre), menciptakan musik tubuh (body percussion) dan alat bekas, serta memahami tinggi-rendah nada, panjang-pendek bunyi, dan dinamika.',
        keyConcepts: [
          'Bunyi Alam: bunyi alami dari alam atau makhluk hidup (angin bertiup, gemericik air, ombak laut, guntur, kicauan burung). Bunyi Buatan: bunyi akibat aktivitas manusia atau alat (peluit polisi, klakson bus, bel sekolah, tepukan tangan).',
          'Warna bunyi (timbre): ciri khas pembeda kualitas suara antarorang (suara Wulan vs David) atau antaralat musik meskipun menyanyikan nada yang sama.',
          'Body percussion (musik tubuh): menghasilkan irama memakai anggota tubuh sendiri (tepuk tangan, hentak kaki, tepuk paha, jentik jari). Botol plastik diisi beras/jagung lalu digoyangkan meniru prinsip alat musik marakas.',
          'Unsur Nada & Bunyi: Nada = bunyi dengan getaran teratur; Desah = bunyi getaran tak teratur. Tinggi-rendah nada = pitch (suara kucing nyaring = nada tinggi; suara sapi berat = nada rendah). Keras-lembut bunyi = dinamika. Panjang-pendek bunyi = durasi atau nilai ketukan nada.',
        ],
        rulesAndFormulas: [
          'Eksperimen gelas berisi air saat diketuk: semakin SEDIKIT air di dalam gelas, getarannya semakin cepat sehingga menghasilkan nada paling TINGGI!',
        ],
        thinkingPattern:
          'Bedakan asal bunyinya: dari alam tanpa alat buatan manusia = bunyi alam; dibuat manusia/mesin = bunyi buatan. Ingat eksperimen gelas: air paling SEDIKIT -> nada paling TINGGI!',
      },
      {
        id: 'sm-bab-2',
        title: 'Unit 2 · Pengembangan Ritme, Ketukan, Tempo & Birama',
        summary:
          'Merasakan denyut ketukan tetap (beat), membedakan tempo cepat dan lambat sesuai suasana lagu, melanjutkan pola irama berulang, serta mengelompokkan hitungan ke dalam birama 2/4, 3/4, dan 4/4.',
        keyConcepts: [
          'Ketukan (beat): denyut ajeg/konstan seperti detak jarum jam yang menjadi dasar hitungan dalam bermusik.',
          'Tempo: cepat atau lambatnya lagu dinyanyikan (lagu perjuangan/mars = tempo cepat bersemangat; lagu pengantar tidur = tempo lambat dan lembut).',
          'Melanjutkan pola irama berulang (contoh: PROK-prok-DUK): lingkari 1 kelompok pola inti lalu ulang kembali dari awal (PROK-prok) setelah selesai satu putaran DUK.',
        ],
        rulesAndFormulas: [
          'Birama 2/4 = 2 ketukan tiap ruas birama (SATU-dua, SATU-dua).',
          'Birama 3/4 = 3 ketukan tiap ruas birama (SATU-dua-tiga, contoh lagu: Burung Kakatua & Desaku yang Kucinta).',
          'Birama 4/4 = 4 ketukan tiap ruas birama (1-2-3-4, contoh lagu: Balonku Ada Lima & Indonesia Raya).',
        ],
        thinkingPattern:
          'Hitung jumlah ketukan sebelum hitungan kembali ke angka "SATU"! Kembali setelah 2 = birama 2/4; setelah 3 = 3/4; setelah 4 = 4/4.',
      },
      {
        id: 'sm-bab-3',
        title: 'Unit 3 · Alat Musik Ritmis, Melodis, Melodi & Notasi Angka',
        summary:
          'Memahami pengertian melodi, mengelompokkan alat musik ritmis dan melodis beserta 5 cara memainkannya, mengenal angklung, serta membaca notasi angka 1–7 dan tanda titik pemanjang.',
        keyConcepts: [
          'Melodi adalah rangkaian nada yang tersusun secara berurutan tinggi-rendahnya sehingga membentuk alunan lagu yang indah.',
          'Alat musik ritmis (tak bernada, pengatur irama/ketukan): kendang dan rebana (dipukul), triangle (dipukul stik besi), marakas (digoyangkan), dan tamborin (digoyangkan atau dipukul ringan).',
          'Alat musik melodis (memiliki tangga nada do-re-mi untuk memainkan lagu): pianika (ditiup & tekan tuts), rekorder (ditiup & tutup lubang), angklung (alat musik bambu tradisional Jawa Barat yang digoyangkan hingga berbunyi nada melodis), gitar & kecapi (dipetik), serta biola (digesek).',
          'Notasi angka tangga nada pokok: 1 (do), 2 (re), 3 (mi), 4 (fa), 5 (sol), 6 (la), 7 (si). Jadi not angka 1, 3, dan 5 dibaca do, mi, sol.',
        ],
        rulesAndFormulas: [
          'Tanda titik di belakang/kanan not angka (contoh: "5 .") berfungsi MEMPERPANJANG bunyi nada sebanyak 1 ketukan tambahan (panjang-pendek bunyi).',
        ],
        thinkingPattern:
          'Cek apakah alat musiknya bisa memainkan lagu do-re-mi: jika bisa = Melodis (pianika, rekorder, angklung, gitar); jika hanya pengatur ketukan tanpa nada = Ritmis (kendang, rebana, marakas, tamborin, triangle).',
      },
      {
        id: 'sm-bab-4',
        title: 'Unit 4 · Lagu Wajib, Lagu Daerah Jawa Timur & Ansambel Musik',
        summary:
          'Mengenal pencipta lagu kebangsaan dan lagu anak, melestarikan lagu daerah Jawa Timur, berlatih artikulasi dalam permainan ansambel musik bersama, serta memberikan apresiasi yang santun.',
        keyConcepts: [
          'Pencipta lagu kebangsaan "Indonesia Raya": Wage Rudolf (W.R.) Supratman (saat menyanyikannya wajib berdiri sikap tegak sempurna).',
          'Pencipta lagu anak populer (Ibu Sud / Saridjah Niung): "Tik-Tik Bunyi Hujan" dan "Naik-Naik ke Puncak Gunung" (bercerita tentang keindahan pemandangan pegunungan dan pohon cemara).',
          'Lagu daerah Jawa Timur: "Rek Ayo Rek" (Surabaya) dan "Tanduk Majeng" (Madura). (Lagu daerah lain: Apuse dari Papua, Soleram dari Riau).',
          'Ansambel musik: bermain musik secara bersama-sama dalam kelompok memadukan alat musik ritmis, melodis, dan vokal; kunci suksesnya adalah kerja sama, saling mendengarkan, dan mengikuti ketukan bersama.',
        ],
        rulesAndFormulas: [
          'Artikulasi = kejelasan pengucapan kata serta huruf vokal (a-i-u-e-o) dan konsonan saat bernyanyi.',
          'Apresiasi santun: menyimak tertib saat teman tampil, memberi tepuk tangan, dan menyampaikan pujian serta masukan dengan sopan.',
        ],
        thinkingPattern:
          'Hafalkan lagu daerah Provinsi Jawa Timur ("Rek Ayo Rek" & "Tanduk Majeng"), pencipta lagu "Indonesia Raya" (W.R. Supratman), serta lagu ciptaan Ibu Sud ("Tik-Tik Bunyi Hujan")!',
      },
    ],
    sources: [
      {
        title: 'Buku Panduan Guru Seni Musik untuk SD/MI Kelas II Kurikulum Merdeka',
        publisher: 'Kemendikdasmen RI (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/katalog',
      },
      {
        title: 'Portal Materi Seni & Budaya Rumah Pendidikan',
        publisher: 'Kemendikdasmen RI',
        url: 'https://rumah.pendidikan.go.id/',
      },
      {
        title: 'Mengenal Alat Musik Angklung & Unsur Musik',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Angklung',
      },
      {
        title: 'Daftar Lagu Daerah Jawa Timur & Nusantara',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Daftar_lagu_daerah_Indonesia',
      },
    ],
  },
];

export const MATERI_INTI_MAP: Record<SubjectId, StudyGuide> = MATERI_INTI_LIST.reduce(
  (acc, item) => {
    acc[item.subjectId] = item;
    return acc;
  },
  {} as Record<SubjectId, StudyGuide>
);
