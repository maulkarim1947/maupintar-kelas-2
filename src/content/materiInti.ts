import type { StudyGuide, SubjectId } from '../types.ts';

export const MATERI_INTI_LIST: StudyGuide[] = [
  {
    subjectId: 'bahasa-indonesia',
    overview:
      'Memahami perasaan tokoh, aturan huruf kapital & tanda baca, menjaga kesehatan mata, unsur kalimat SPOK, kata depan di, keselamatan jalan raya, serta kerukunan keluarga dan budaya Noken.',
    chapters: [
      {
        id: 'bi-bab-1',
        title: 'Bab 1 · Mengenal Perasaan & Menenangkan Diri',
        summary:
          'Setiap kejadian menimbulkan perasaan berbeda yang tampak dari mimik wajah dan sikap tubuh kita. Puisi juga dibaca dengan mimik serta intonasi yang sesuai.',
        keyConcepts: [
          'Senang & bangga: bibir tersenyum lebar melengkung ke atas dan kedua mata berbinar.',
          'Malu: wajah menunduk, pipi memerah, dan merasa tidak enak hati karena berbuat salah.',
          'Terkejut: mata membelalak lebar dan mulut terbuka bulat saat mendengar suara keras.',
          'Mengalah: sengaja mengalah agar tidak terjadi pertengkaran dan suasana kembali rukun.',
          'Menenangkan diri saat marah: tarik napas dalam-dalam lalu berhitung 1 sampai 10.',
        ],
        rulesAndFormulas: [
          'Puisi = karya sastra tersusun atas bait-bait indah, berirama, dibaca dengan mimik & intonasi.',
          'Huruf kapital wajib dipakai di: awal kalimat, nama hari (Senin), nama orang (Wulan), dan nama kota (Sidoarjo).',
          'Tanda koma (,) memisahkan perincian lebih dari dua benda sebelum kata "dan" (Contoh: gula, tepung, dan minyak).',
          'Kalimat tanya memakai kata tanya (Di mana, Apa, Siapa) dan wajib diakhiri tanda tanya (?).',
        ],
        thinkingPattern:
          'Baca ciri mimik wajah pada cerita dulu (senyum, menunduk, atau mata membelalak), lalu cocokkan dengan nama perasaannya. Untuk ejaan, cek 4 hal: awal kalimat, nama orang, hari, dan kota!',
      },
      {
        id: 'bi-bab-2',
        title: 'Bab 2 · Menjaga Mata, Gawai & Unsur Kalimat (SPOK)',
        summary:
          'Belajar membaca dengan posisi sehat, mengenal arti gawai, membaca grafik batang sederhana, serta mengenali Subjek, Predikat, Objek, dan Keterangan.',
        keyConcepts: [
          'Jarak aman membaca buku adalah 30 sentimeter dengan duduk tegak dan cahaya terang.',
          'Aturan kesehatan mata saat menatap layar adalah 20-20-20, disertai makan sayur/buah kaya vitamin A (wortel, bayam, tomat, pepaya).',
          'Gawai = peranti elektronik praktis untuk komunikasi & belajar (telepon pintar, laptop, tablet).',
          'Selisih data pada grafik batang = jumlah terbanyak dikurangi jumlah tersedikit.',
        ],
        rulesAndFormulas: [
          'Subjek (S) = pelaku yang melakukan pekerjaan (siapa yang berbuat).',
          'Predikat (P) = kata kerja atau pekerjaan yang dilakukan.',
          'Objek (O) = benda/hal yang dikenai pekerjaan tepat setelah kata kerja.',
          'Keterangan (K) = penjelas tempat (di halaman) atau waktu (pada pagi hari).',
        ],
        thinkingPattern:
          'Untuk mencari Subjek, tanya "Siapa yang melakukan?". Untuk Objek, tanya "Apa yang dimakan/ditangkap?". Jika ada kata tempat seperti "di halaman", itu pasti Keterangan Tempat.',
      },
      {
        id: 'bi-bab-3',
        title: 'Bab 3 · Keselamatan Jalan, Kata Depan "di", Keluarga & Noken',
        summary:
          'Memahami aturan menyeberang jalan 4T, membedakan "di" kata depan dan awalan, mengenal keluarga besar, dan kalimat aktif-pasif bertema tas Noken.',
        keyConcepts: [
          'Pejalan kaki berjalan di trotoar dan menyeberang di zebra cross saat lampu lalu lintas berwarna merah.',
          'Aturan 4T menyeberang jalan: Tunggu sebentar, Tengok kanan, Tengok kiri, Tengok kanan lagi.',
          'Kalimat perintah larangan memakai kata "Jangan" dan diakhiri tanda seru (!).',
          'Keluarga besar = keluarga inti (ayah, ibu, anak sulung/bungsu) + kakek, nenek, paman, bibi.',
          'Noken = tas rajut khas Papua dari serat kulit kayu pohon genemo yang dipilin lalu disangkutkan di kepala.',
        ],
        rulesAndFormulas: [
          '"di" DIPISAH jika diikuti nama tempat/lokasi (contoh: di lemari, di ruang kelas, di rumah).',
          '"di-" DIGABUNG jika membentuk kata kerja pasif (contoh: ditemukan, dibantu, dipakai, dipilin).',
          'Kalimat Aktif -> Pasif: tukar posisi Objek menjadi Subjek, dan ubah awalan me- menjadi di- (Mama memilin serat -> Serat dipilin oleh Mama).',
        ],
        thinkingPattern:
          'Uji kata "di": bisakah diganti "ke" atau "dari"? Jika bisa (di lemari -> ke lemari), tulis DIPISAH. Jika itu kata kerja (dipakai, dibantu), tulis SERANGKAI.',
      },
    ],
    sources: [
      {
        title: 'Portal Resmi Buku Teks Kurikulum Merdeka Kelas 2 SD',
        publisher: 'Kemendikdasmen RI (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/',
      },
      {
        title: 'Portal Pembelajaran Rumah Pendidikan',
        publisher: 'Kemendikdasmen RI',
        url: 'https://rumah.pendidikan.go.id/',
      },
      {
        title: 'Ensiklopedia Ejaan Bahasa Indonesia yang Disempurnakan (EYD)',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Ejaan_Bahasa_Indonesia_yang_Disempurnakan',
      },
      {
        title: 'Tas Tradisional Noken Papua',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Noken',
      },
    ],
  },
  {
    subjectId: 'bahasa-jawa',
    overview:
      'Sinau babagan alam semesta lan swara aksara Jawa (jejeg-miring), dolanan tradhisional, basa krama inggil, pola ukara J-W-L-K, nganti struktur teks narasi.',
    chapters: [
      {
        id: 'bj-bab-1',
        title: 'Pasinaon 1 · Alam Semesta & Aksara Swara (Jejeg lan Miring)',
        summary:
          'Mengenal perangan utama alam (srengenge, banyu, bumi) serta membedakan pengucapan vokal Jawa jejeg (sempurna) dan miring (berubah bunyi).',
        keyConcepts: [
          'Srengenge menehi cahya lan panas ing wayah awan; banyu kanggo ngombe, adus, lan nyirami tanduran.',
          'Swara "a" jejeg ing basa Jawa diwaca kaya "o" (tuladha: sapa, apa, desa, sega).',
          'Swara "u" jejeg diwaca sampurna "u" (udan), dene "u" miring owah (watuk, sarung).',
          'Swara "i" miring unine rada owah kaya "é" (piring, gadhing), dene "i" jejeg cetha (pari, siji).',
          'Swara "o" miring diwaca "å" (kodhok), dene "o" jejeg diwaca "o" cetha (soto, toko).',
        ],
        rulesAndFormulas: [
          'Paugeran gampang: "a" jejeg Jawa = unine dadi /ɔ/ kaya "sapa, sega".',
          'Vokal "e" taling diwaca "é" (lele, sate, jahe), dene "e" pepet diwaca "ê" (pelem, sega).',
        ],
        thinkingPattern:
          'Ucapkan kata Jawa dengan suara pelan: jika bunyinya tetap asli (u pada udan, o pada soto), itu jejeg (kecuali vokal a Jawa yang justru jejeg saat berbunyi o seperti sapa, desa).',
      },
      {
        id: 'bj-bab-2',
        title: 'Pasinaon 2 · Dolanan Tradhisional & Basa Krama Alus',
        summary:
          'Mengenal aneka permainan tradisional Jawa beserta manfaatnya serta membiasakan unggah-ungguh basa krama ketika berbicara dengan orang tua.',
        keyConcepts: [
          'Dhakon: dolanan wong loro nganggo papan kayu bolong-bolong lan wiji kewuk, nglatih etungan.',
          'Egrang: nganggo rong lonjor pring mawa pancadan, nglatih keseimbangan awak.',
          'Dolanan nganggo tembang: Jamuran lan Cublak-cublak Suweng.',
          'Mupangate dolanan tradhisional: nglatih urip rukun, jujur, lan gotong-royong.',
        ],
        rulesAndFormulas: [
          'Basa Krama Alus dienggo bocah enom marang wong tuwa utawa guru.',
          'Kosakata Krama Inggil wajib: Sirah = Mustaka · Mripat = Paningal · Alis = Imba · Ngombe = Ngunjuk · Lunga = Tindak · Pasar = Peken · Numpak = Nitih.',
          'Tuladha ukara krama: "Ibu lunga menyang pasar numpak becak" -> "Ibu tindak dhateng peken nitih becak."',
        ],
        thinkingPattern:
          'Ganti kata kerja dan kata benda satu per satu ke bentuk krama: lunga -> tindak, menyang -> dhateng, pasar -> peken, numpak -> nitih.',
      },
      {
        id: 'bj-bab-3',
        title: 'Pasinaon 3 · Unsur Ukara (J-W-L-K) & Teks Narasi',
        summary:
          'Memahami teks palapuran kegiatan harian, memetakan unsur kalimat Jejer-Wasesa-Lesan-Katrangan, serta mengenal struktur dan unsur intrinsik cerita narasi.',
        keyConcepts: [
          'Teks palapuran: karangan sing nyritakake kegiyatan padinan nyata (resik-resik omah, sinau, nggarap PR).',
          'Jejer (J) = pelaku; Wasesa (W) = pakaryan; Lesan (L) = kang dikenani pakaryan; Katrangan (K) = panggonan/wektu.',
          'Struktur Teks Narasi: Orientasi (pambuka paraga/latar) -> Komplikasi (prakara) -> Resolusi (pangudhare prakara) -> Koda (panutup/amanat).',
        ],
        rulesAndFormulas: [
          'Pola K-J-W-L: "Wingi sore (K) + Risma (J) + tuku (W) + roti (L)."',
          'Unsur Intrinsik Crita: Tema (gagasan pokok), Paraga (tokoh), Alur (rerangkening kadadeyan), Latar (panggonan & wektu), lan Amanat (pesen moral).',
        ],
        thinkingPattern:
          'Cocokkan pola J-W-L-K secara berurutan dari kiri ke kanan. Untuk teks narasi: awal pengenalan = Orientasi, penyelesaian masalah = Resolusi, pesan penutup = Koda.',
      },
    ],
    sources: [
      {
        title: 'Portal Pembelajaran Bahasa Daerah & Kurikulum Merdeka',
        publisher: 'Rumah Pendidikan Kemendikdasmen',
        url: 'https://rumah.pendidikan.go.id/',
      },
      {
        title: 'Mengenal Bahasa Jawa & Ragam Unggah-Ungguh',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Bahasa_Jawa',
      },
      {
        title: 'Permainan Tradisional Dhakon / Congklak',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Congklak',
      },
      {
        title: 'Permainan Tradisional Egrang',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Egrang',
      },
    ],
  },
  {
    subjectId: 'btq',
    overview:
      'Menguasai arah menulis huruf hijaiah, bentuk sambung awal-tengah-akhir, 6 huruf yang tidak bisa disambung ke kiri, harakat & mad, mengurai huruf, serta Surah Al-Fatihah & Al-Ikhlas.',
    chapters: [
      {
        id: 'btq-bab-1',
        title: 'Bab 1 · Kaidah Menulis & Menyambung Huruf Hijaiah',
        summary:
          'Huruf hijaiah berjumlah 29 huruf dan selalu ditulis dari sebelah kanan ke sebelah kiri. Ada huruf yang berubah bentuk saat disambung, dan ada 6 huruf pemutus.',
        keyConcepts: [
          'Arah menulis tulisan Arab: dari sebelah kanan menuju sebelah kiri.',
          'Huruf Mim (م) di tengah kata berbentuk kepala bulat bertangkai kanan kiri (ـمـ).',
          'Huruf Tha’ (ط) dan Zha’ (ظ) bentuk dasarnya tetap utuh tidak berubah meski di awal, tengah, atau akhir.',
          'Huruf Hamzah (ء) ditulis dalam 4 posisi: berdiri sendiri (ء), di atas Alif (أ/إ), di atas Ya’ tanpa titik (ئـ), dan di atas Wau (ؤ).',
        ],
        rulesAndFormulas: [
          '6 Huruf Hijaiah yang TIDAK BISA disambung ke huruf sebelah kirinya: Alif (ا), Dal (د), Dzal (ذ), Ra’ (ر), Zai (ز), dan Wau (و).',
          'Contoh uraian pisah kata: كِتَابٌ -> كِ تَ ا بٌ | أَحْسَنَ -> أَ حْ سَ نَ.',
          'Contoh merangkai huruf: عَ بْ دُ هُ -> عَبْدُهُ (Dal putus dengan Ha’) | جَ نَّ ةً -> جَنَّةً.',
        ],
        thinkingPattern:
          'Ingat jembatan keledai 6 huruf pemutus: "A-Da-Dza-Ra-Za-Wa" (ا د ذ ر ز و). Setelah bertemu salah satu huruf ini, huruf berikutnya wajib ditulis terpisah di sebelah kirinya.',
      },
      {
        id: 'btq-bab-2',
        title: 'Bab 2 · Harakat, Tanda Baca & Bacaan Panjang (Mad)',
        summary:
          'Mengenal harakat fathah (a), kasrah (i), dammah (u), sukun, tanwin, tasydid, dan mad thabi’i pada lafaz Al-Qur’an.',
        keyConcepts: [
          'Fathah (garis di atas) = vokal "a"; Kasrah (garis miring di bawah) = vokal "i"; Dammah (seperti wau kecil) = vokal "u".',
          'Tasydid / Syiddah ( ّ ) dibaca ganda atau ditekan, misalnya وَتَبَّ (wa tabba).',
          'Sukun ( ْ ) mematikan bunyi huruf, misalnya وَسْوَسِ (waswasi).',
          'Mad Thabi’i (panjang 2 harakat): Fathah diikuti Alif, Kasrah diikuti Ya’ sukun (مُسْتَقِيْمٌ, أَبَابِيْلَ).',
        ],
        rulesAndFormulas: [
          'Cek pasangan panjang: a + ا = ā | i + يْ = ī | u + وْ = ū.',
          'Huruf bertasydid artinya ada 2 huruf kembar yang digabung menjadi satu dengan tanda ( ّ ).',
        ],
        thinkingPattern:
          'Perhatikan satu per satu huruf dari kanan ke kiri, cek tanda di atas/bawah huruf, dan periksa apakah ada huruf mati (sukun) atau tasydid sebelum memilih lafaz Latin atau Arab yang tepat.',
      },
      {
        id: 'btq-bab-3',
        title: 'Bab 3 · Surah Al-Fatihah & Surah Al-Ikhlas',
        summary:
          'Memahami nama lain, urutan ayat, bacaan, dan kandungan pokok Surah Al-Fatihah (7 ayat) serta Surah Al-Ikhlas (4 ayat).',
        keyConcepts: [
          'Surah Al-Fatihah = Pembukaan (7 ayat), disebut juga As-Sab’ul Matsani (7 ayat yang dibaca berulang-ulang) dan Ummul Qur’an / Ummul Kitab (induk Al-Qur’an).',
          'Ayat ke-4 Al-Fatihah: Maaliki yaumid-diin; Ayat ke-5: Iyyaaka na’budu wa iyyaaka nasta’iin (Hanya kepada Engkau kami menyembah dan memohon pertolongan).',
          'Surah Al-Ikhlas = surah ke-112 di Juz 30 (Juz ‘Amma), golongan Makkiyah, terdiri atas 4 ayat tentang tauhid / keesaan Allah Swt.',
          'Allaahush-shamad = Allah tempat bergantung dan meminta; Lam yalid wa lam yuulad = Allah tidak beranak dan tidak diperanakkan.',
          'Orang yang menyekutukan Allah Swt. disebut musyrik dan perbuatannya adalah syirik.',
        ],
        rulesAndFormulas: [
          'Urutan 7 ayat Al-Fatihah: (1) Bismillah -> (2) Alhamdu lillahi rabbil-‘aalamiin -> (3) Ar-rahmaanir-rahiim -> (4) Maaliki yaumid-diin -> (5) Iyyaaka na’budu -> (6) Ihdinash-shiraathal-mustaqiim -> (7) Shiraathalladziina... wa ladh-dhaalliin.',
          'Urutan 4 ayat Al-Ikhlas: (1) Qul huwallaahu ahad -> (2) Allaahush-shamad -> (3) Lam yalid wa lam yuulad -> (4) Wa lam yakun lahuu kufuwan ahad.',
        ],
        thinkingPattern:
          'Hafalkan kata kunci tiap ayat: ayat 4 Al-Fatihah = Maaliki, ayat 5 = Iyyaaka na’budu. Untuk Al-Ikhlas: ayat 2 = Shamad (tempat bergantung), ayat 3 = tidak beranak & tidak diperanakkan.',
      },
    ],
    sources: [
      {
        title: 'Al-Qur’an Digital Resmi Kementerian Agama RI',
        publisher: 'Lajnah Pentashihan Mushaf Al-Qur’an Kemenag',
        url: 'https://quran.kemenag.go.id/',
      },
      {
        title: 'Mengenal Huruf Hijaiyah & Abjad Arab',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Abjad_Arab',
      },
      {
        title: 'Kandungan & Terjemahan Surah Al-Fatihah',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Surah_Al-Fatihah',
      },
      {
        title: 'Kandungan & Terjemahan Surah Al-Ikhlas',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Surah_Al-Ikhlas',
      },
    ],
  },
  {
    subjectId: 'matematika',
    overview:
      'Menguasai nilai tempat puluhan & satuan, perbandingan (<, >, =), penjumlahan & pengurangan maju-mundur, bangun datar & bangun ruang, posisi benda, serta pola berulang.',
    chapters: [
      {
        id: 'mtk-bab-1',
        title: 'Bab 1 · Bilangan, Nilai Tempat, Perbandingan & Urutan',
        summary:
          'Membilang benda berkelompok 10-an, menulis nama bilangan, menentukan nilai tempat puluhan dan satuan, serta membandingkan dan mengurutkan bilangan.',
        keyConcepts: [
          '1 ikatan puluhan = 10 batang. Jadi 3 ikatan puluhan + 7 satuan = 30 + 7 = 37 (tiga puluh tujuh).',
          'Pada bilangan dua angka (misal 42): angka kiri = puluhan (bernilai 40), angka kanan = satuan (bernilai 2).',
          'Bentuk penjumlahan panjang: 39 = 3 puluhan + 9 satuan = 30 + 9.',
          'Simbol perbandingan: > berarti lebih dari (45 > 42), < berarti kurang dari (28 < 34), = sama dengan.',
        ],
        rulesAndFormulas: [
          'Langkah membandingkan 2 bilangan: bandingkan angka PULUHAN lebih dulu; jika sama, baru bandingkan angka SATUAN.',
          'Urut maju dari 35 = 36, 37, 38 (+1 tiap langkah). Urut dari terbesar = cari puluhan paling besar dulu.',
        ],
        thinkingPattern:
          'Mulut simbol ">" selalu terbuka ke arah bilangan yang lebih besar! Jangan tertukar antara 46 (empat puluh enam) dan 64 (enam puluh empat).',
      },
      {
        id: 'mtk-bab-2',
        title: 'Bab 2 · Penjumlahan, Pengurangan & Operasi Campuran',
        summary:
          'Menghitung penjumlahan dengan cara hitung maju, pasangan bilangan 10 (number bonds), mencari selisih, serta soal cerita penjumlahan dan pengurangan berurutan.',
        keyConcepts: [
          'Hitung maju dari bilangan terbesar: 12 + 6 = 18.',
          'Pasangan bilangan 10 (number bonds): 4 berpasangan dengan 6 karena 4 + 6 = 10.',
          'Mencari salah satu bagian atau selisih = bilangan besar dikurangi bilangan kecil (8 - 5 = 3; 16 - 11 = 5).',
          'Operasi campuran dikerjakan urut dari kiri: 20 - 11 + 3 = 9 + 3 = 12.',
        ],
        rulesAndFormulas: [
          'Kata kunci TAMBAH (+): membeli lagi, menerima, jumlah seluruhnya.',
          'Kata kunci KURANG (-): dimakan, diberikan, tersisa, selisih, berapa kurangnya.',
        ],
        thinkingPattern:
          'Baca soal cerita perlahan dari kalimat pertama sampai akhir, tandai apakah bendanya bertambah (+) atau berkurang (-), lalu hitung langkah demi langkah.',
      },
      {
        id: 'mtk-bab-3',
        title: 'Bab 3 · Bangun Datar, Bangun Ruang, Posisi & Pola',
        summary:
          'Membedakan segi banyak & lengkung, menggabung/mengurai bangun datar, mengenal ciri bangun ruang (balok, kubus, tabung, kerucut), menentukan arah kanan-kiri, serta pola berulang.',
        keyConcepts: [
          'Segitiga memiliki 3 sisi lurus dan 3 titik sudut. Persegi panjang memiliki 4 sisi (2 pasang sama panjang) & 4 sudut siku-siku.',
          'Lingkaran (jam dinding bulat) bukan segi banyak karena dibatasi garis lengkung.',
          'Memotong persegi panjang lewat garis diagonal menghasilkan 2 segitiga siku-siku sama besar.',
          'Bangun ruang memiliki isi/volume: Balok (kotak pasta gigi), Kubus (dadu, rubik — 6 sisi persegi), Tabung (kaleng susu), Kerucut (topi ulang tahun).',
          'Menentukan kanan & kiri pada gambar mengikuti tangan kanan dan kiri pembaca.',
        ],
        rulesAndFormulas: [
          'Bangun Datar = punya panjang & lebar (datar). Bangun Ruang = 3 dimensi, punya isi/volume.',
          'Pola berulang (warna, bentuk, gerak, atau bunyi): temukan kelompok inti yang diulang lalu lanjutkan urutannya!',
        ],
        thinkingPattern:
          'Untuk soal pola, lingkari 1 kelompok pola yang berulang (misal: Merah-Kuning-Biru atau Lingkaran-Segitiga-Persegi), lalu tebak posisi yang hilang sesuai urutan kelompok itu.',
      },
    ],
    sources: [
      {
        title: 'Buku Matematika SD Kelas 2 Kurikulum Merdeka',
        publisher: 'Kemendikdasmen RI (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/',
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
        title: 'Mengenal Bangun Ruang Kubus, Balok, dan Tabung',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Bangun_ruang',
      },
    ],
  },
  {
    subjectId: 'pai',
    overview:
      'Memahami Surah An-Nas & Al-Mu’awwidzatain, makharijul huruf, Asmaulhusna (Al-Hafiiz, Al-Waliy, Al-‘Aliim, Al-Khabiir), akhlak terpuji, azan-iqamah, salat fardu 17 rakaat, dan kisah Nabi Nuh as.',
    chapters: [
      {
        id: 'pai-bab-1',
        title: 'Bab 1 · Surah An-Nas, Makhraj & Empat Asmaulhusna',
        summary:
          'Belajar memohon perlindungan kepada Allah melalui Surah An-Nas, melafalkan huruf dari tempat keluarnya (makhraj), dan meneladani 4 Asmaulhusna.',
        keyConcepts: [
          'Surah An-Nas artinya Manusia (6 ayat, surah ke-114). Bersama Surah Al-Falaq disebut Al-Mu’awwidzatain (dua surah perlindungan).',
          'Makhraj Asy-Syafatain (kedua bibir): huruf Ba’ (ب) dan Mim (م). Makhraj Al-Halq (tenggorokan): ء، هـ، ع، ح، غ، خ.',
          'Al-Hafiiz = Maha Memelihara (menjaga kebersihan, merawat tanaman, keteraturan langit-bumi).',
          'Al-Waliy = Maha Melindungi (berdoa minta keselamatan saat hujan lebat).',
          'Al-‘Aliim = Maha Mengetahui (jujur tidak menyontek karena yakin Allah mengetahui segala sesuatu).',
          'Al-Khabiir = Maha Teliti (memeriksa kembali seluruh jawaban ujian dengan cermat).',
        ],
        rulesAndFormulas: [
          'Hafalkan 4 arti Asmaulhusna: Al-Hafiiz (Memelihara), Al-Waliy (Melindungi), Al-‘Aliim (Mengetahui), Al-Khabiir (Teliti).',
        ],
        thinkingPattern:
          'Cocokkan kata kunci perilaku pada cerita: merawat tanaman = Memelihara (Al-Hafiiz); tidak menyontek = Mengetahui (Al-‘Aliim); cek ulang soal = Teliti (Al-Khabiir).',
      },
      {
        id: 'pai-bab-2',
        title: 'Bab 2 · Akhlak Terpuji, Azan, Iqamah & Salat Fardu',
        summary:
          'Membiasakan kasih sayang, empati, tutur kata lembut, dan kejujuran, serta memahami tata cara azan, iqamah, dan salat fardu 5 waktu.',
        keyConcepts: [
          'Kasih sayang kepada keluarga (pamit & salam), teman sebaya (bermain rukun), dan empati (menjenguk teman sakit).',
          'Manfaat jujur (seperti mengembalikan uang temuan): dipercaya orang lain, hati tenang, disayang Allah.',
          'Azan = panggilan pemberitahuan masuk waktu salat (muazin = yang azan; mustami’ = yang mendengar). Tambahan azan Subuh: Ash-shalatu khairum minan-naum (salat lebih baik daripada tidur).',
          'Iqamah = tanda salat berjamaah akan segera dimulai.',
          'Tuma’ninah = diam berhenti sejenak dengan tenang saat rukuk, i’tidal, sujud, dan duduk di antara dua sujud.',
        ],
        rulesAndFormulas: [
          'Total salat fardu = 17 rakaat sehari semalam: Subuh (2) + Zuhur (4) + Asar (4) + Magrib (3) + Isya (4) = 17.',
          'Syarat sah muazin: beragama Islam, berakal sehat, mumayiz/balig, dan laki-laki.',
        ],
        thinkingPattern:
          'Bedakan Azan (tanda waktu salat sudah tiba) dengan Iqamah (tanda salat segera dimulai). Ingat jumlah rakaat Magrib adalah 3 saat matahari terbenam.',
      },
      {
        id: 'pai-bab-3',
        title: 'Bab 3 · Keteladanan Kisah Nabi Nuh as.',
        summary:
          'Mengambil hikmah dari perjuangan dakwah Nabi Nuh as. yang sabar selama 950 tahun serta keteguhan hati sebagai Rasul Ulul Azmi.',
        keyConcepts: [
          'Nabi Nuh as. putra Lamik adalah rasul pertama yang diutus Allah Swt. mengajak kaum Bani Rasib meninggalkan berhala.',
          'Nabi Nuh as. mendapat gelar Rasul Ulul Azmi karena kesabaran dan keteguhan hati luar biasa.',
          'Putra Nabi Nuh as. yang membangkang dan tenggelam bersama kaum kafir bernama Kan’an.',
          'Membuat bahtera/kapal besar di atas bukit menunjukkan kerja keras dan ketaatan penuh kepada Allah Swt.',
          'Meneladani kesabaran Nabi Nuh as. di sekolah: tidak mudah marah saat diejek teman.',
        ],
        rulesAndFormulas: [
          'Kunci keselamatan penumpang bahtera Nabi Nuh as.: beriman dan taat kepada perintah Allah Swt.',
        ],
        thinkingPattern:
          'Ingat tokoh pentingnya: kaum = Bani Rasib, putra yang ingkar = Kan’an, gelar = Ulul Azmi, sikap utama = sabar & kerja keras.',
      },
    ],
    sources: [
      {
        title: 'Surah An-Nas & Terjemahan Resmi Kemenag RI',
        publisher: 'Qur’an Kemenag RI',
        url: 'https://quran.kemenag.go.id/',
      },
      {
        title: 'Mengenal 99 Asmaulhusna & Maknanya',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Asmaulhusna',
      },
      {
        title: 'Tata Cara & Rukun Salat Fardu',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Salat',
      },
      {
        title: 'Kisah Keteladanan Nabi Nuh as.',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Nuh',
      },
    ],
  },
  {
    subjectId: 'pjok',
    overview:
      'Membedakan gerak dasar nonlokomotor, lokomotor, dan manipulatif, menjunjung fair play & strategi kolaborasi, serta melatih kecepatan, kelentukan, dan keseimbangan statis-dinamis.',
    chapters: [
      {
        id: 'pjok-bab-1',
        title: 'Bab 1 · Tiga Gerak Dasar (Nonlokomotor, Lokomotor, Manipulatif)',
        summary:
          'Setiap gerakan olahraga dikelompokkan menjadi tiga gerak dasar berdasarkan ada tidaknya perpindahan tempat dan penggunaan alat/objek.',
        keyConcepts: [
          'Gerak Nonlokomotor = gerakan di tempat TANPA berpindah posisi (mengayun lengan, meliukkan badan, membungkuk, memutar kepala, permainan Patung Ajaib).',
          'Gerak Lokomotor = gerakan yang BERPINDAH dari satu tempat ke tempat lain (berlari, melompat, merangkak, permainan Petualang Cilik).',
          'Gerak Manipulatif = gerakan memainkan atau membawa OBJEK/alat seperti bola (melempar bola ke kaleng, menangkap, menendang, memukul bola).',
        ],
        rulesAndFormulas: [
          'Cek 2 pertanyaan cepat: (1) Pindah tempat? -> Lokomotor. (2) Pakai bola/objek? -> Manipulatif. (3) Diam di tempat tanpa objek? -> Nonlokomotor.',
        ],
        thinkingPattern:
          'Bayangkan kamu sedang melakukan gerakannya: jika kakimu tetap di satu titik saat pemanasan, itu nonlokomotor. Jika pakai bola, itu manipulatif.',
      },
      {
        id: 'pjok-bab-2',
        title: 'Bab 2 · Fair Play, Kolaborasi Tim & Kecepatan',
        summary:
          'Menjaga sportivitas saat menang maupun kalah, bekerja sama dalam regu, serta melatih kecepatan gerak dan kecepatan reaksi.',
        keyConcepts: [
          'Fair play (sportivitas): saat menang tetap rendah hati dan tidak mengejek lawan; saat kalah berlapang dada dan memberi selamat kepada pemenang.',
          'Strategi kolaborasi: kerja sama kompak antar anggota tim (permainan Menara Gelas, Hadang/Gobak Sodor, Tangkap Ekorku, Bola Tangan, Kasti).',
          'Kecepatan gerak & reaksi dilatih lewat permainan Batu-Gunting-Kertas (Batu = jari mengepal rapat; Kertas = lima jari terbuka lebar), lompat tali (skipping), dan Hijau Hitam.',
        ],
        rulesAndFormulas: [
          'Aturan Batu-Gunting-Kertas: Batu mengalahkan Gunting, Kertas mengalahkan Batu, Gunting mengalahkan Kertas.',
        ],
        thinkingPattern:
          'Semua sikap mengejek atau menyalahkan wasit bertentangan dengan fair play. Untuk soal Batu-Gunting-Kertas, perhatikan posisi jari: mengepal = Batu, terbuka semua = Kertas, huruf V = Gunting.',
      },
      {
        id: 'pjok-bab-3',
        title: 'Bab 3 · Kelentukan (Fleksibilitas) & Keseimbangan',
        summary:
          'Melatih kelentukan otot agar terhindar dari cedera serta membedakan latihan keseimbangan statis (diam) dan keseimbangan dinamis (bergerak).',
        keyConcepts: [
          'Kelentukan (fleksibilitas) = kemampuan sendi dan otot meregang maksimal agar gerak luwes dan terhindar dari cedera.',
          'Contoh latihan kelentukan: cium lutut (duduk selonjor), sikap kobra (telungkup angkat dada), sikap kayang (membusur bertumpu tangan dan kaki).',
          'Keseimbangan Statis = seimbang dalam posisi DIAM (sikap bangau berdiri 1 kaki, sikap pesawat terbang, sikap huruf V duduk angkat kaki).',
          'Keseimbangan Dinamis = seimbang sambil BERPINDAH TEMPAT (berjalan meniti garis lurus / balok titian, berjalan jinjit membawa buku di kepala).',
        ],
        rulesAndFormulas: [
          'Statis = DIAM di tempat. Dinamis = BERGERAK berpindah tempat.',
        ],
        thinkingPattern:
          'Lihat kata kerjanya: jika "berdiri diam" atau "duduk membentuk huruf V", itu statis. Jika "berjalan meniti garis" atau "berjalan jinjit", itu dinamis.',
      },
    ],
    sources: [
      {
        title: 'Buku PJOK Kelas 2 SD Kurikulum Merdeka',
        publisher: 'Kemendikdasmen RI (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/',
      },
      {
        title: 'Portal Materi Gerak Dasar Rumah Pendidikan',
        publisher: 'Kemendikdasmen RI',
        url: 'https://rumah.pendidikan.go.id/',
      },
      {
        title: 'Pendidikan Jasmani, Olahraga, dan Kesehatan',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Pendidikan_jasmani',
      },
    ],
  },
  {
    subjectId: 'pancasila',
    overview:
      'Mematuhi aturan di rumah, mengenal perancang & makna bagian Garuda Pancasila, menghubungkan 5 simbol perisai dengan pengamalannya, serta mengenal tokoh perumus dasar negara.',
    chapters: [
      {
        id: 'pkn-bab-1',
        title: 'Bab 1 · Aturan di Lingkungan Keluarga',
        summary:
          'Aturan dibuat agar hidup di rumah bersih, tertib, nyaman, dan rukun, serta wajib dipatuhi oleh seluruh anggota keluarga tanpa terkecuali.',
        keyConcepts: [
          'Aturan pagi & kebersihan: melipat selimut/merapikan tempat tidur, menyapu halaman, mengembalikan mainan ke kotak.',
          'Aturan sopan santun: berpamitan dan mencium tangan orang tua sebelum ke sekolah, berbicara lemah lembut kepada kakak dan adik.',
          'Aturan belajar & makan: tidur tepat waktu agar tubuh segar di sekolah, mencuci tangan dan berdoa sebelum makan, makan sambil duduk tenang (tidak berlarian).',
          'Akibat melanggar aturan: hidup tidak teratur dan muncul perselisihan di rumah.',
        ],
        rulesAndFormulas: [
          'Siapa yang wajib menaati aturan keluarga? SELURUH anggota keluarga (ayah, ibu, kakak, dan adik).',
        ],
        thinkingPattern:
          'Cek apakah perilaku membuat rumah tertib & rukun (patuh aturan) atau berantakan & berbahaya (melanggar aturan, seperti makan sambil berlari).',
      },
      {
        id: 'pkn-bab-2',
        title: 'Bab 2 · Garuda Pancasila & Lima Simbol Sila',
        summary:
          'Mengenal perancang lambang negara, makna helai bulu hari kemerdekaan, serta arti kelima simbol dalam perisai Garuda Pancasila.',
        keyConcepts: [
          'Perancang lambang Garuda Pancasila (1950): Sultan Hamid II. Semboyan pada pita putih: Bhinneka Tunggal Ika (berbeda-beda tetapi tetap satu jua).',
          'Perisai melambangkan perjuangan, pertahanan, dan perlindungan diri.',
          'Jumlah bulu sayap kanan & kiri = 17 helai (tanggal 17); bulu ekor = 8 helai (bulan Agustus ke-8).',
          'Sila 1 (Bintang) = Ketuhanan Yang Maha Esa; Sila 2 (Rantai Emas) = Kemanusiaan yang Adil dan Beradab; Sila 3 (Pohon Beringin) = Persatuan Indonesia; Sila 4 (Kepala Banteng) = Kerakyatan/Musyawarah; Sila 5 (Padi & Kapas) = Keadilan Sosial (pangan & sandang).',
        ],
        rulesAndFormulas: [
          'Pasangan Pengamalan: Berdoa & hormati ibadah = Sila 1 · Menolong teman jatuh = Sila 2 · Piket kelas bersama = Sila 3 · Musyawarah pilih ketua kelas = Sila 4 · Menabung, hemat, & adil berbagi = Sila 5.',
        ],
        thinkingPattern:
          'Hafalkan jembatan simbol: 1 Bintang (Tuhan), 2 Rantai (Saling tolong), 3 Beringin (Berteduh/Bersatu), 4 Banteng (Suka berkumpul = Musyawarah), 5 Padi Kapas (Makan & Pakaian = Adil/Hemat).',
      },
      {
        id: 'pkn-bab-3',
        title: 'Bab 3 · Tokoh Perumus Dasar Negara & Panitia Sembilan',
        summary:
          'Mengenal para pahlawan pendiri bangsa yang merumuskan dasar negara Pancasila pada sidang BPUPKI (29 Mei – 1 Juni 1945) dan Piagam Jakarta.',
        keyConcepts: [
          '3 tokoh pengusul rumusan dasar negara di sidang BPUPKI: Moh. Yamin, Soepomo, dan Ir. Soekarno.',
          'Drs. Mohammad Hatta: Wakil Ketua Panitia Sembilan sekaligus Wakil Presiden RI pertama (khas berkacamata bulat & peci hitam).',
          'Anggota Panitia Sembilan perumus Piagam Jakarta lainnya antara lain K.H. Wahid Hasyim, Abdul Kahar Muzakir, H. Agus Salim, Mr. A.A. Maramis, Mr. Achmad Soebardjo, dan Abikoesno Tjokrosoejoso.',
        ],
        rulesAndFormulas: [
          'Tanggal lahir istilah Pancasila dalam pidato Ir. Soekarno = 1 Juni 1945 pada sidang BPUPKI.',
        ],
        thinkingPattern:
          'Jangan tertukar antara perancang lambang Garuda (Sultan Hamid II, tahun 1950) dengan 3 tokoh pengusul dasar negara di BPUPKI (Moh. Yamin, Soepomo, Ir. Soekarno, tahun 1945).',
      },
    ],
    sources: [
      {
        title: 'Buku Pendidikan Pancasila Kelas 2 SD Kurikulum Merdeka',
        publisher: 'Kemendikdasmen RI (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/',
      },
      {
        title: 'Lambang Negara Garuda Pancasila & Maknanya',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Garuda_Pancasila',
      },
      {
        title: 'Dasar Negara Pancasila & Lima Sila',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Pancasila',
      },
      {
        title: 'Sejarah Sidang BPUPKI & Perumusan Dasar Negara',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/BPUPKI',
      },
    ],
  },
  {
    subjectId: 'seni-rupa',
    overview:
      'Mengenal jenis garis & bidang organis-geometris, pencampuran warna primer-sekunder, karya 2D/3D & fungsi terapan, apresiasi & teknik ATM, serta teknik dussel, kolase, cubit, dan pilin.',
    chapters: [
      {
        id: 'sr-bab-1',
        title: 'Bab 1 · Garis, Bidang & Pencampuran Warna',
        summary:
          'Membedakan arah garis, menemukan garis dalam huruf alfabet, membedakan bidang geometris dan organis, serta mencampur warna primer menjadi warna sekunder.',
        keyConcepts: [
          'Garis vertikal = tegak lurus (|) seperti batang pohon; Horizontal = mendatar (—) seperti tepi meja; Diagonal = miring (/).',
          'Huruf garis zig-zag tajam: N dan Z. Huruf garis lengkung seperti bulan sabit: C dan D.',
          'Garis paling luar pembatas bentuk benda disebut kontur (outline).',
          'Bidang organis (bentuk alam bebas): awan, daun pohon, genangan air. Bidang geometris (beraturan): segitiga (atap/pohon cemara), persegi panjang, lingkaran.',
        ],
        rulesAndFormulas: [
          '3 Warna Primer (Pokok): MERAH, KUNING, BIRU. (Putih & Hitam adalah warna NETRAL!).',
          'Pencampuran Warna Sekunder: Biru + Kuning = HIJAU · Merah + Kuning = ORANYE (Jingga) · Merah + Biru = UNGU.',
        ],
        thinkingPattern:
          'Hafalkan segitiga warna: Merah-Kuning-Biru itu Primer. Jika dicampur dua-dua: MK = Oranye, BK = Hijau, MB = Ungu. Putih & hitam bukan primer.',
      },
      {
        id: 'sr-bab-2',
        title: 'Bab 2 · Karya 2D & 3D, Fungsi Terapan, Imajinasi & Apresiasi',
        summary:
          'Memahami dimensi karya seni, fungsi seni rupa terapan vs murni, cara menggali ide dengan teknik ATM, serta sikap santun saat mengapresiasi karya teman.',
        keyConcepts: [
          'Karya 2 Dimensi (gambar/poster): datar, punya panjang & lebar, hanya dilihat dari arah depan.',
          'Seni Rupa Terapan: memiliki keindahan sekaligus fungsi pakai sehari-hari (piring keramik, tas anyaman, kursi ukir).',
          'Apresiasi seni rupa: mengamati, menikmati, menghargai, dan memberi komentar sopan serta memuji kelebihan karya teman.',
          'Teknik ATM untuk menggali ide: Amati, Tiru, lalu Modifikasi menjadi karya baru. Imajinasi tiap anak berbeda karena pengalaman dan daya khayal berbeda.',
        ],
        rulesAndFormulas: [
          'Alat berkarya (tidak habis dipakai): pensil grafit (mudah dihapus), penghapus, kuas, gunting, penggaris.',
          'Pewarna kering (tanpa air): pensil warna, krayon, pastel minyak. Pewarna basah: cat air, cat poster, tinta bak.',
        ],
        thinkingPattern:
          'Bedakan "Alat" (tidak habis seperti gunting/kuas) dan "Bahan" (habis dipakai seperti kertas/cat). Karya 2D hanya dilihat dari depan.',
      },
      {
        id: 'sr-bab-3',
        title: 'Bab 3 · Bahan Lunak & Teknik Berkarya (Dussel, Kolase, Cubit, Pilin)',
        summary:
          'Mengenal bahan lunak alami dan buatan serta teknik menggambar dan membentuk karya dua dimensi maupun tiga dimensi.',
        keyConcepts: [
          'Playdough buatan sendiri memakai minyak goreng agar lentur dan menolak air (tidak lengket). Bahan lunak alami dari alam: tanah liat.',
          'Teknik Dussel (gosok): menggosokkan arsiran pensil/krayon dengan jari, kapas, atau penghapus untuk efek gelap terang & tekstur halus (sama prinsipnya dengan menggambar pada kaca berdebu).',
          'Teknik Kolase: menempelkan berbagai bahan berbeda jenis (biji-bijian, daun kering, kapas, kain perca) pada pola gambar.',
          'Teknik Pijat / Cubit (pinching): menekan & menjepit tanah liat memakai ibu jari dan jari telunjuk.',
          'Teknik Pilin (coiling): memelintir tanah liat memanjang menyerupai tali untuk menambah tinggi atau hiasan wadah.',
        ],
        rulesAndFormulas: [
          'Kolase = bahan BERBEDA jenis ditempel. Mozaik = kepingan bahan SEJENIS.',
        ],
        thinkingPattern:
          'Cocokkan kata kerjanya: menggosok untuk gelap-terang = dussel; menempel aneka bahan = kolase; menjepit dengan ibu jari-telunjuk = cubit/pinching; memelintir seperti tali = pilin/coiling.',
      },
    ],
    sources: [
      {
        title: 'Buku Panduan Seni Rupa Kelas 2 SD Kurikulum Merdeka',
        publisher: 'Kemendikdasmen RI (SIBI)',
        url: 'https://buku.kemendikdasmen.go.id/',
      },
      {
        title: 'Pengertian & Cabang Seni Rupa',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Seni_rupa',
      },
      {
        title: 'Teori Warna Primer & Pencampurannya',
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
];

export const MATERI_INTI_MAP: Record<SubjectId, StudyGuide> = MATERI_INTI_LIST.reduce(
  (acc, item) => {
    acc[item.subjectId] = item;
    return acc;
  },
  {} as Record<SubjectId, StudyGuide>
);
