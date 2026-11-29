import type { StudyGuide, SubjectId } from '../types.ts';

export const MATERI_INTI_LIST: StudyGuide[] = [
  {
    subjectId: 'bahasa-indonesia',
    overview:
      'Buku Bahasa Indonesia Kelas 2 SD Kurikulum Merdeka ("Keluargaku Unik"): Bab 1 Mengenal Perasaan, Bab 2 Menjaga Kesehatan, Bab 3 Berhati-hati di Mana Saja, dan Bab 4 Keluargaku Unik.',
    chapters: [
      {
        id: 'bi-bab-1',
        title: 'Bab 1 · Mengenal Perasaan',
        summary:
          'Setiap peristiwa menimbulkan perasaan yang berbeda dan terlihat dari mimik wajah. Siswa juga belajar menenangkan diri saat marah, membaca puisi, serta memakai huruf kapital dan tanda baca sesuai EYD V.',
        keyConcepts: [
          'Senang & bangga: bibir tersenyum lebar melengkung ke atas dan kedua mata berbinar cerah.',
          'Malu: wajah menunduk, pipi memerah, dan merasa tidak enak hati karena telah berbuat kurang baik.',
          'Terkejut: kedua mata membelalak lebar dan mulut terbuka bulat saat mendengar suara keras seperti petir.',
          'Mengalah (KBBI): mengaku kalah atau sengaja tidak mempertahankan keinginannya agar tidak bertengkar demi kerukunan.',
          'Menenangkan diri saat marah: menarik napas dalam-dalam lalu berhitung 1 sampai 10 secara perlahan.',
        ],
        rulesAndFormulas: [
          'Puisi = karya sastra yang disusun dalam bait-bait indah, memiliki rima atau irama, serta dibaca dengan mimik dan intonasi yang sesuai isi.',
          'Huruf kapital (EYD V): dipakai di awal kalimat, nama hari (Senin), nama orang (Wulan), dan nama kota/geografi (Sidoarjo). Kata "hari" tetap huruf kecil.',
          'Tanda koma (,): dipakai di antara unsur-unsur perincian lebih dari dua benda sebelum kata "dan" (Contoh: Ibu membeli gula, tepung, dan minyak goreng.).',
          'Kalimat tanya memakai kata tanya seperti "Di mana" (ditulis terpisah karena menanyakan tempat) dan wajib diakhiri tanda tanya (?).',
        ],
        thinkingPattern:
          'Amati petunjuk mimik wajah pada bacaan (senyum, menunduk, atau mata membelalak) untuk menentukan perasaannya. Untuk ejaan, periksa 4 hal: awal kalimat, nama orang, nama hari, dan nama tempat!',
      },
      {
        id: 'bi-bab-2',
        title: 'Bab 2 · Menjaga Kesehatan',
        summary:
          'Membiasakan posisi membaca yang sehat, menjaga kesehatan mata dari layar gawai dengan aturan 20-20-20, membaca grafik batang sederhana, serta mengenali pola kalimat S-P-O-K.',
        keyConcepts: [
          'Posisi membaca sehat: duduk tegak dengan jarak aman mata ke buku minimal 30 sentimeter di tempat yang cukup terang.',
          'Aturan 20-20-20 saat memakai gawai: setiap 20 menit menatap layar, alihkan pandangan ke objek berjarak 20 kaki (sekitar 6 meter) selama 20 detik.',
          'Makanan sumber vitamin A untuk kesehatan mata: wortel, bayam, tomat, dan buah pepaya.',
          'Gawai (KBBI): peranti elektronik atau mekanis dengan fungsi praktis (contoh: telepon pintar, laptop, dan komputer tablet).',
          'Grafik batang tegak: tinggi batang menunjukkan jumlah data; selisih dicari dengan mengurangi jumlah terbanyak dengan jumlah tersedikit (Jeruk 12 - Pisang 5 = 7 siswa).',
        ],
        rulesAndFormulas: [
          'Subjek (S) = pelaku yang melakukan pekerjaan (siapa yang berbuat, misal: Kucing peliharaan Gina).',
          'Predikat (P) = kata kerja atau pekerjaan yang dilakukan pelaku (misal: memakan, menyiram, menangkap).',
          'Objek (O) = benda atau sasaran langsung yang dikenai pekerjaan tepat setelah kata kerja (misal: buah pepaya manis).',
          'Keterangan (K) = penjelas tempat (di teras rumah, di halaman) atau penjelas waktu (pada pagi hari).',
        ],
        thinkingPattern:
          'Untuk menemukan Subjek, tanyakan "Siapa yang melakukan?". Untuk Objek, tanyakan "Apa yang dimakan/ditangkap?". Kata yang diawali "di + tempat" seperti "di halaman" berfungsi sebagai Keterangan Tempat.',
      },
      {
        id: 'bi-bab-3',
        title: 'Bab 3 · Berhati-hati di Mana Saja',
        summary:
          'Mengutamakan keselamatan pejalan kaki di jalan raya dengan aturan 4T, memahami kalimat perintah larangan, dan membedakan kata depan "di" (terpisah) dengan awalan "di-" (serangkai).',
        keyConcepts: [
          'Trotoar: jalur khusus pejalan kaki yang ditinggikan di tepi jalan raya agar aman dari kendaraan bermotor.',
          'Zebra cross: garis-garis putih di jalan sebagai tempat aman untuk menyeberang jalan saat lampu lalu lintas kendaraan menyala merah (kendaraan berhenti).',
          'Aturan 4T sebelum menyeberang: (1) Tunggu sebentar di tepi jalan, (2) Tengok kanan, (3) Tengok kiri, (4) Tengok kanan lagi.',
          'Kalimat perintah larangan: diawali kata "Jangan" (misalnya "Jangan bermain kejar-kejaran di tepi jalan raya!") dan diakhiri tanda seru (!).',
        ],
        rulesAndFormulas: [
          'Kata depan "di" DIPISAH jika diikuti kata benda penunjuk tempat/lokasi (contoh: di lemari, di ruang kelas, di rumah).',
          'Awalan "di-" DIGABUNG jika membentuk kata kerja pasif (contoh: disimpan, ditemukan, dibantu, dipakai, dipilin).',
        ],
        thinkingPattern:
          'Uji cepat kata "di": bisakah diganti dengan kata "ke" atau "dari"? Jika bisa (di lemari -> ke lemari), tulis DIPISAH. Jika menunjukkan tindakan/kata kerja (dipakai, dibantu), tulis SERANGKAI.',
      },
      {
        id: 'bi-bab-4',
        title: 'Bab 4 · Keluargaku Unik',
        summary:
          'Mengenal perbedaan keluarga inti dan keluarga besar, keberagaman budaya melalui tas Noken Papua, membaca tabel jadwal piket keluarga, serta mengubah kalimat aktif menjadi pasif.',
        keyConcepts: [
          'Keluarga inti terdiri atas ayah, ibu, dan anak (anak pertama disebut anak sulung; anak terakhir/termuda disebut anak bungsu).',
          'Keluarga besar adalah keluarga inti ditambah kerabat lain seperti kakek, nenek, paman, dan bibi.',
          'Noken adalah tas rajut tradisional khas masyarakat Papua dari serat kulit kayu pohon genemo (melinjo) yang dipakai dengan cara disangkutkan di kepala/dahi.',
          'Memilin adalah kegiatan memutar atau memintal serat kulit kayu menggunakan tangan hingga menjadi tali panjang sebelum dirajut menjadi noken.',
          'Membaca tabel: pertemukan baris mendatar (nama anggota keluarga) dengan kolom menurun (hari Sabtu/Minggu).',
        ],
        rulesAndFormulas: [
          'Kalimat Aktif: Subjek melakukan pekerjaan dan predikat berawalan me- (Contoh: Mama memilin serat kulit kayu pohon genemo menjadi benang).',
          'Kalimat Pasif: Subjek dikenai pekerjaan dan predikat berawalan di- (Contoh: Serat kulit kayu pohon genemo dipilin oleh Mama menjadi benang).',
        ],
        thinkingPattern:
          'Saat mengubah kalimat aktif ke pasif, tukar posisi Objek ke depan menjadi Subjek, ubah awalan me- pada kata kerja menjadi di-, dan pertahankan seluruh keterangan makna kalimat.',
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
        title: 'Ejaan Bahasa Indonesia yang Disempurnakan (EYD V)',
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
      'Kurikulum Basa Jawa Jawa Timur & Sidoarjo (Tantri Basa Kelas 2 SD): Wulangan Swara Jejeg-Miring, Alam Semesta, Dolanan Tradhisional, Unggah-Ungguh Basa Krama, Unsur Ukara J-W-L-K, lan Teks Narasi.',
    chapters: [
      {
        id: 'bj-bab-1',
        title: 'Wulangan 1 · Alam Semesta & Swara Jejeg lan Swara Miring',
        summary:
          'Mangerteni perangan utama alam semesta (banyu, bumi, lan srengenge) sarta mbedakake pangucapan vokal basa Jawa kang diarani swara jejeg (sampurna) lan swara miring (owah unine).',
        keyConcepts: [
          'Perangan utama alam kang dibutuhake manungsa, kewan, lan tanduran yaiku srengenge (menehi cahya lan panas ing wayah awan) sarta banyu (kanggo ngombe, adus, lan nyirami tanduran).',
          'Swara Jejeg (swara sampurna): swara kang pangucapane padha karo aksara Jawa asline (ora owah).',
          'Swara Miring (swara ora sampurna): swara kang pangucapane owah utawa beda karo aksara asline.',
          'Swara "a" jejeg ing aksara Jawa legena diwaca /ɔ/ (mirib swara o ing basa Indonesia), tuladha: sapa, apa, desa, sega, ana, mara. Dene swara "a" miring diwaca /a/ rata, tuladha: bapak, anak, sekolah.',
          'Swara "i" jejeg: pari, wesi, pipi, siji. Swara "i" miring (rada mirib é): piring, gadhing, adhik, lading.',
          'Swara "u" jejeg [u]: udan, guru, biru. Swara "u" miring [ʊ]: watuk, sarung, wisuh.',
        ],
        rulesAndFormulas: [
          'Swara "e" jejeg / taling diwaca cetha "é": lele, sate, jahe, kowe.',
          'Swara "e" pepet diwaca "ê": pelem, sega, wareg.',
          'Swara "o" jejeg [o]: soto, loro, toko, kono, kilo, belo. Swara "o" miring [ɔ / å]: kodhok, dhondhong, terong, adoh.',
        ],
        thinkingPattern:
          'Eling-eling paugeran Tantri Basa: jejeg tegese ora owah saka swara asli aksara Jawa. Mung vokal "a" jejeg sing unine /ɔ/ kaya "sapa, desa, sega", dene "a" miring unine /a/ kaya "bapak".',
      },
      {
        id: 'bj-bab-2',
        title: 'Wulangan 2 · Dolanan Tradhisional Ing Lingkunganku',
        summary:
          'Ngenal maneka warna dolanan tradhisional Jawa (nganggo piranti utawa tembang dolanan) sarta mupangate tumrap kasarasan lan karukunan bocah.',
        keyConcepts: [
          'Dhakon: dolanan wong loro adhep-adhepan nganggo papan kayu kang ana bolongane lan diisi wiji kewuk; gunane nglatih kapinteran etungan.',
          'Egrang: dolanan nganggo rong lonjor pring dawa mawa pancadan kanggo mlaku; gunane nglatih keseimbangan awak.',
          'Dolanan nganggo tembang dolanan bebarengan: Jamuran lan Cublak-cublak Suweng.',
          'Dolanan beregu ing lapangan: Gobag Sodor lan Bentengan.',
          'Mupangate dolanan tradhisional: nglatih urip rukun, jujur, gotong-royong, lan njaga kasarasan awak.',
        ],
        rulesAndFormulas: [
          'Kelompok dolanan: (1) Tanpa tembang/nganggo alat: Dhakon, Egrang, Bekelan, Engklek. (2) Diiringi tembang: Jamuran, Cublak-cublak Suweng.',
        ],
        thinkingPattern:
          'Gatekna ciri pirantine: papan kayu bolong-bolong + kewuk = dhakon; rong lonjor pring dawa + pancadan = egrang; ditembangake bebarengan = jamuran / cublak-cublak suweng.',
      },
      {
        id: 'bj-bab-3',
        title: 'Wulangan 3 · Pacelathon & Unggah-Ungguh Basa Krama',
        summary:
          'Maragakake pacelathon kanthi polatan (ekspresi) kang trep sarta migunakake basa krama alus lan krama inggil nalika guneman karo wong tuwa utawa guru.',
        keyConcepts: [
          'Nalika maragakake pacelathon isi kabar bungah/seneng, praupane paraga kudu katon sumringah lan mesem.',
          'Basa Krama Alus digunakake dening bocah enom marang wong tuwa (bapak, ibu, simbah) utawa wong kang diajeni.',
          'Tuladha owahan ukara ngoko -> krama: "Ibu lunga menyang pasar numpak becak" dadi "Ibu tindak dhateng peken nitih becak."',
        ],
        rulesAndFormulas: [
          'Kosakata Krama Inggil / Krama wajib: Sirah = Mustaka · Mripat = Paningal · Alis = Imba · Ngombe = Ngunjuk · Lunga = Tindak · Menyang = Dhateng · Pasar = Peken · Numpak = Nitih.',
        ],
        thinkingPattern:
          'Yen ngowahi ukara ngoko menyang basa krama, gantinen saben tembung kerja lan tembung aran siji mbaka siji (lunga -> tindak, pasar -> peken, numpak -> nitih).',
      },
      {
        id: 'bj-bab-4',
        title: 'Wulangan 4 · Teks Palapuran, Pola Ukara (J-W-L-K) & Teks Narasi',
        summary:
          'Nulis teks palapuran kagiyatan padinan, milah kalungguhan tembung sajrone ukara (Jejer, Wasesa, Lesan, Katrangan), sarta mangerteni struktur lan unsur intrinsik teks narasi.',
        keyConcepts: [
          'Teks Palapuran: karangan kang nyritakake asil kagiyatan nyata padinan (ngresiki paturon, nyapu latar, sinau, lan nggarap PR).',
          'Jejer (J) = paraga kang nindakake pakaryan; Wasesa (W) = tembung kriya/pakaryan; Lesan (L) = kang dikenani pakaryan; Katrangan (K) = nuduhake wektu utawa panggonan.',
          'Tuladha J-W-K: "Adi (J) tekan (W) ing sekolahan (K. panggonan) jam setengah pitu (K. wektu)." Tuladha K-J-W-L: "Wingi sore (K) Risma (J) tuku (W) roti (L)."',
          'Struktur Teks Narasi: (1) Orientasi (pambuka paraga, wektu, panggonan), (2) Komplikasi (muncul prakara), (3) Resolusi (pangudhare/cara ngrampungake masalah), (4) Koda (panutup/dudutan/amanat).',
        ],
        rulesAndFormulas: [
          'Unsur Intrinsik Crita Narasi: Tema (gagasan pokok/underaning crita), Paraga (tokoh), Alur (rerangkening kadadeyan urut wektu), Latar (panggonan, wektu, kahanan — dudu kadadeyan), lan Amanat (pesen moral).',
        ],
        thinkingPattern:
          'Pilah ukara saka kiwa menyang tengen: sapa sing tumindak (Jejer), apa pakaryane (Wasesa), apa sing dikenani (Lesan), kapan/ing ngendi (Katrangan). Ing narasi: pambuka = Orientasi, ngrampungake masalah = Resolusi, panutup = Koda.',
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
      'Modul Muatan Lokal BTQ Kelas 2 SD Semester Ganjil (Kab. Sidoarjo): Kaidah Penulisan & Penyambungan Huruf Hijaiah, Harakat & Mad Thabi’i, Mengurai Kata, serta Surah Al-Fatihah dan Surah Al-Ikhlas.',
    chapters: [
      {
        id: 'btq-bab-1',
        title: 'Bab 1 · Kaidah Menulis, Menyambung & Mengurai Huruf Hijaiah',
        summary:
          'Memahami arah menulis Arab dari kanan ke kiri, perubahan bentuk huruf di awal-tengah-akhir, 6 huruf yang tidak bisa disambung ke kiri, serta mengurai dan merangkai kata.',
        keyConcepts: [
          'Tulisan Arab/huruf hijaiah selalu ditulis dan dibaca dari sebelah kanan ke sebelah kiri. Dalam buku BTQ/PAI, jumlah huruf hijaiah umumnya 29 (jika Alif dan Hamzah dipisah), 28 (jika disatukan), atau 30 (jika ditambah Lam-Alif لا).',
          'Huruf Mim (م) di tengah kata berbentuk kepala bulat bertangkai kanan dan kiri (ـمـ). Pada kata سَكَتَ huruf tengahnya Kaf (ك), pada بَقَرَ huruf awalnya Ba’ (بَـ), pada جَحَدَ huruf tengahnya Ha’ kecil (ـحَـ).',
          'Huruf Tha’ (ط) dan Zha’ (ظ) bentuk pokoknya tetap utuh tidak berubah di awal, tengah, maupun akhir kata (hanya bertambah garis penyambung).',
          'Huruf Hamzah (ء) ditulis dalam 4 keadaan: berdiri sendiri (ء), di atas atau di bawah Alif (أ / إ), di atas Ya’ tanpa titik (ئـ), dan di atas Wau (ؤ).',
        ],
        rulesAndFormulas: [
          '6 Huruf Pemutus (hanya bisa disambung dari kanan, TIDAK bisa disambung ke huruf sebelah kirinya): Alif (ا), Dal (د), Dzal (ذ), Ra’ (ر), Zai (ز), dan Wau (و).',
          'Mengurai kata ke huruf lepas: كِتَابٌ -> كِ تَ ا بٌ | أَحْسَنَ -> أَ حْ سَ نَ.',
          'Merangkai huruf menjadi kata: عَ بْ دُ هُ -> عَبْدُهُ (Dal terputus dari Ha’) | جَ نَّ ةً -> جَنَّةً (Ta’ marbutah di akhir).',
        ],
        thinkingPattern:
          'Hafalkan 6 huruf pemutus "A-Da-Dza-Ra-Za-Wa" (ا د ذ ر ز و). Jika bertemu salah satunya, huruf di sebelah kirinya wajib ditulis terpisah. Selalu baca dan urai huruf mulai dari sebelah KANAN!',
      },
      {
        id: 'btq-bab-2',
        title: 'Bab 2 · Harakat, Tanda Baca Sukun-Tasydid & Mad Thabi’i',
        summary:
          'Mengenal tanda baca vokal (fathah, kasrah, dammah), tanda mati (sukun), tanda huruf ganda (tasydid), dan bacaan panjang 2 harakat (mad thabi’i).',
        keyConcepts: [
          'Fathah ( ـَ ) di atas huruf berbunyi "a"; Kasrah ( ـِ ) di bawah huruf berbunyi "i"; Dammah ( ـُ ) seperti wau kecil di atas huruf berbunyi "u".',
          'Sukun ( ـْ ) mematikan bunyi huruf, contoh pada Surah An-Nas ayat ke-5: يُوَسْوِسُ (yuwaswisu — sukun pada huruf Sin).',
          'Tasydid / Syiddah ( ـّ ) berarti huruf dibaca ganda atau ditekan, contoh pada Surah Al-Lahab ayat 1: وَتَبَّ (wa tabba).',
          'Mad Thabi’i (bacaan panjang 2 harakat): fathah diikuti Alif, kasrah diikuti Ya’ sukun, atau dammah diikuti Wau sukun, contoh: مُسْتَقِيْمٌ (mustaqiimun) dan أَبَابِيْلَ (abaabiila).',
        ],
        rulesAndFormulas: [
          'Rumus Mad Thabi’i: Fathah + ا = ā | Kasrah + يْ = ī | Dammah + وْ = ū.',
        ],
        thinkingPattern:
          'Teliti harakat setiap huruf satu per satu dari kanan: cek apakah ada Ya’ sukun/Alif yang memanjangkan bunyi, sukun yang mematikan huruf, atau tasydid yang menggandakan bunyi.',
      },
      {
        id: 'btq-bab-3',
        title: 'Bab 3 · Surah Al-Fatihah',
        summary:
          'Memahami nama lain, jumlah dan urutan ayat, bacaan tartil beserta transliterasi Latin baku Kemenag, serta arti Surah Al-Fatihah.',
        keyConcepts: [
          'Al-Fatihah berarti Pembukaan (surah ke-1, golongan Makkiyah, terdiri atas 7 ayat menurut Mushaf Standar Indonesia yang menghitung Basmalah sebagai ayat ke-1).',
          'Nama lain Surah Al-Fatihah: As-Sab’ul Matsani (tujuh ayat yang dibaca berulang-ulang dalam salat) dan Ummul Qur’an / Ummul Kitab (induk Al-Qur’an).',
          'Ayat ke-2: Al-hamdu lillaahi rabbil-‘aalamiin (اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ) = Segala puji bagi Allah, Tuhan seluruh alam.',
          'Ayat ke-4: Maaliki yaumid-diin (مٰلِكِ يَوْمِ الدِّيْنِ) = Pemilik hari pembalasan.',
          'Ayat ke-5: Iyyaaka na’budu wa iyyaaka nasta’iin = Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami memohon pertolongan.',
          'Akhir ayat ke-7: غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّاۤلِّيْنَ dibaca ghairil-maghdhuubi ‘alaihim wa ladh-dhaalliin.',
        ],
        rulesAndFormulas: [
          'Urutan 7 ayat: (1) Bismillaahir-rahmaanir-rahiim -> (2) Al-hamdu lillaahi rabbil-‘aalamiin -> (3) Ar-rahmaanir-rahiim -> (4) Maaliki yaumid-diin -> (5) Iyyaaka na’budu wa iyyaaka nasta’iin -> (6) Ihdinash-shiraathal-mustaqiim -> (7) Shiraathalladziina an’amta ‘alaihim ghairil-maghdhuubi ‘alaihim wa ladh-dhaalliin.',
        ],
        thinkingPattern:
          'Hafalkan awal tiap ayat Al-Fatihah secara berurutan agar tidak tertukar antara ayat ke-2 (Al-hamdu), ayat ke-4 (Maaliki), ayat ke-5 (Iyyaaka na’budu), dan ayat ke-7 (Shiraathalladziina).',
      },
      {
        id: 'btq-bab-4',
        title: 'Bab 4 · Surah Al-Ikhlas',
        summary:
          'Memahami identitas surah, lafaz ayat 1–4, terjemahan, serta pengamalan tauhid dalam Surah Al-Ikhlas.',
        keyConcepts: [
          'Surah Al-Ikhlas adalah surah ke-112 di dalam Al-Qur’an, terletak pada Juz 30 (Juz ‘Amma), tergolong surah Makkiyah, dan terdiri atas 4 ayat.',
          'Pokok kandungan Surah Al-Ikhlas: memurnikan keyakinan akan keesaan Allah Swt. (tauhid).',
          'Ayat ke-2: اَللّٰهُ الصَّمَدُ (Allaahush-shamad) = Allah tempat bergantung dan meminta segala sesuatu.',
          'Ayat ke-3: لَمْ يَلِدْ وَلَمْ يُوْلَدْ (Lam yalid wa lam yuulad) = Allah tidak beranak dan tidak pula diperanakkan.',
          'Ayat ke-4: وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ = Dan tidak ada sesuatu yang setara dengan-Nya.',
          'Orang yang menyekutukan Allah Swt. disebut musyrik dan perbuatannya disebut syirik. Pelajar muslim berdoa dan beribadah hanya kepada Allah Swt.',
        ],
        rulesAndFormulas: [
          'Urutan 4 ayat Al-Ikhlas: (1) Qul huwallaahu ahad -> (2) Allaahush-shamad -> (3) Lam yalid wa lam yuulad -> (4) Wa lam yakun lahuu kufuwan ahad.',
        ],
        thinkingPattern:
          'Ingat arti tiap ayat Al-Ikhlas: (1) Maha Esa, (2) Tempat bergantung (Ash-Shamad), (3) Tidak beranak & tidak diperanakkan, (4) Tidak ada yang setara.',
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
      'Buku Matematika SD Kelas 2 Kurikulum Merdeka (Kemendikbudristek, Dara Retno Wulan & Rasfaniwaty): Bab 1 Ayo Membilang sampai dengan 50, Bab 2 Penjumlahan dan Pengurangan, Bab 3 Bentuk di Sekitar Kita, dan Bab 4 Posisi Benda dan Pola di Sekitar Kita.',
    chapters: [
      {
        id: 'mtk-bab-1',
        title: 'Bab 1 · Ayo Membilang sampai dengan 50',
        summary:
          'Mengelompokkan benda per sepuluhan, membaca dan menulis lambang serta nama bilangan, menentukan nilai tempat puluhan-satuan, membandingkan, dan mengurutkan bilangan.',
        keyConcepts: [
          'Membilang berkelompok 10-an: setiap 1 ikatan puluhan bernilai 10. Contoh: 3 ikatan puluhan + 7 satuan = 30 + 7 = 37 (tiga puluh tujuh).',
          'Membaca lambang bilangan: 46 dibaca empat puluh enam (bukan enam puluh empat).',
          'Nilai tempat pada bilangan dua angka (misal 42): angka 4 di sebelah kiri menempati tempat puluhan (bernilai 40); angka 2 di kanan menempati tempat satuan (bernilai 2).',
          'Bentuk penjumlahan panjang nilai tempat: 39 = 3 puluhan + 9 satuan = 30 + 9.',
          'Simbol perbandingan: ">" berarti lebih dari (45 > 42), "<" berarti kurang dari (28 < 34), dan "=" berarti sama dengan.',
        ],
        rulesAndFormulas: [
          'Cara membandingkan 2 bilangan: bandingkan angka PULUHAN terlebih dahulu; jika puluhannya sama, baru bandingkan angka SATUAN.',
          'Urut maju dari 35 (+1 tiap langkah): 36, 37, 38. Mengurutkan dari terbesar ke terkecil: pilih angka puluhan terbesar dahulu (41, 39, 27, 23).',
        ],
        thinkingPattern:
          'Mulut tanda ">" selalu terbuka menghadap bilangan yang lebih besar! Cek puluhan terlebih dahulu sebelum satuan.',
      },
      {
        id: 'mtk-bab-2',
        title: 'Bab 2 · Penjumlahan dan Pengurangan',
        summary:
          'Menyelesaikan penjumlahan dan pengurangan menggunakan hitung maju, pasangan bilangan 10 (number bonds), mencari selisih, serta soal cerita operasi campuran.',
        keyConcepts: [
          'Hitung maju dari bilangan terbesar: 12 + 6 = 18; 9 + 8 = 17.',
          'Pasangan bilangan 10 (number bonds): pasangan angka 4 agar jumlahnya 10 adalah 6 (karena 4 + 6 = 10).',
          'Mencari bagian yang belum diketahui atau selisih/berapa kurangnya: kurangkan bilangan besar dengan bilangan kecil (8 - 5 = 3; 19 - 7 = 12; 16 - 11 = 5).',
          'Operasi campuran berurutan: kerjakan dari kiri ke kanan sesuai alur cerita (20 - 11 + 3 = 9 + 3 = 12).',
        ],
        rulesAndFormulas: [
          'Kata kunci Penjumlahan (+): membeli lagi, menerima tambahan, jumlah seluruhnya.',
          'Kata kunci Pengurangan (-): diberikan kepada orang lain, dimakan, tersisa, selisih, berapa kurangnya.',
        ],
        thinkingPattern:
          'Baca soal cerita perlahan dari awal sampai akhir, tandai kejadian yang menambah (+) atau mengurangi (-), lalu hitung satu langkah demi satu langkah.',
      },
      {
        id: 'mtk-bab-3',
        title: 'Bab 3 · Bentuk di Sekitar Kita (Bangun Datar & Bangun Ruang)',
        summary:
          'Mengenal bangun segi banyak dan bentuk lengkung, sifat segitiga dan segi empat, menyusun serta mengurai bangun datar, hingga membedakan bangun datar 2D dan bangun ruang 3D.',
        keyConcepts: [
          'Segi banyak adalah bangun datar tertutup yang seluruh sisinya berupa garis lurus (minimal 3 sisi). Segitiga memiliki 3 sisi dan 3 titik sudut; persegi panjang memiliki 4 sisi (2 pasang sama panjang) dan 4 sudut siku-siku.',
          'Lingkaran (seperti jam dinding bulat) dibatasi garis lengkung sehingga BUKAN bangun segi banyak.',
          'Menyusun dan mengurai bentuk: 2 segitiga siku-siku sama besar yang digabung pada sisi miringnya membentuk segi empat; memotong persegi panjang lewat garis diagonal menghasilkan 2 segitiga siku-siku sama besar.',
          'Bangun Datar (2 dimensi) hanya memiliki panjang dan lebar tanpa ruang isi; Bangun Ruang (3 dimensi) memiliki panjang, lebar, tinggi, serta isi/volume.',
          'Contoh bangun ruang: Balok (kotak pasta gigi), Kubus (dadu, rubik — 6 sisi persegi sama besar), Tabung (kaleng susu — alas & tutup lingkaran, selimut lengkung), Kerucut (topi ulang tahun).',
        ],
        rulesAndFormulas: [
          'Ciri cepat bangun ruang: 6 sisi persegi sama = Kubus · Sisi persegi panjang = Balok · Alas & tutup lingkaran = Tabung · Alas lingkaran & puncak lancip = Kerucut.',
        ],
        thinkingPattern:
          'Bedakan dulu bendanya datar tipis (2D) atau punya ruang/isi (3D). Pada bangun ruang, amati bentuk alas, tutup, dan ujungnya apakah rata, lingkaran, atau lancip.',
      },
      {
        id: 'mtk-bab-4',
        title: 'Bab 4 · Posisi Benda dan Pola di Sekitar Kita',
        summary:
          'Menentukan letak benda (di atas, di bawah, kanan, kiri) berdasarkan sudut pandang pembaca serta melengkapi pola berulang pada warna, bentuk, gerak, dan bunyi.',
        keyConcepts: [
          'Kosakata posisi benda: di atas, di bawah, di depan, di belakang, di sebelah kanan, dan di sebelah kiri.',
          'Menentukan arah kanan dan kiri pada sebuah gambar mengikuti tangan kanan dan tangan kiri pembaca.',
          'Jenis pola berulang: pola warna (merah-kuning-biru), pola bangun datar (lingkaran-segitiga-persegi), pola gerakan senam (tepuk tangan-hentak kaki-lompat), dan pola suara/bunyi (prok-prok-duk).',
        ],
        rulesAndFormulas: [
          'Langkah melengkapi pola berulang: temukan satu kelompok inti yang berulang secara teratur, hitung urutan anggotanya (1, 2, 3), lalu isi bagian yang kosong.',
        ],
        thinkingPattern:
          'Lingkari satu kelompok pola yang selalu diulang dari awal, lalu ikuti urutannya untuk menebak bagian yang hilang.',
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
      'Buku PAI dan Budi Pekerti Kelas 2 SD Kurikulum Merdeka Kemendikbudristek (Semester 1): Bab 1 Ayo Belajar Al-Qur’an, Bab 2 Mari Mengenal Allah Swt., Bab 3 Ayo Berperilaku Terpuji, Bab 4 Alhamdulillah Aku Bisa Salat, dan Bab 5 Kisah Nabi Nuh a.s.',
    chapters: [
      {
        id: 'pai-bab-1',
        title: 'Bab 1 · Ayo Belajar Al-Qur’an (Surah An-Nas & Makharijul Huruf)',
        summary:
          'Memahami pesan pokok Surah An-Nas sebagai doa perlindungan diri, melafalkan huruf sesuai makharijul huruf, serta menyambung huruf hijaiah.',
        keyConcepts: [
          'Surah An-Nas artinya "manusia", merupakan surah ke-114 (penutup mushaf Al-Qur’an), terdiri atas 6 ayat, dan termasuk surah Makkiyah (turun di Makkah).',
          'Pesan pokok Surah An-Nas: memohon perlindungan hanya kepada Allah Swt. dari kejahatan bisikan setan yang bersembunyi (Min syarril-waswaasil-khannaas).',
          'Surah Al-Falaq dan Surah An-Nas disebut Al-Mu’awwidzatain (dua surah perlindungan diri).',
          'Makharijul huruf (tempat keluarnya bunyi huruf): Ba’ (ب) dan Mim (م) keluar dari dua bibir (Asy-Syafatain); Hamzah (ء), Ha’ besar (هـ), ‘Ain (ع), Ha’ kecil (ح), Ghain (غ), dan Kha’ (خ) keluar dari tenggorokan (Al-Halq).',
          'Huruf بَ خِ لَ seluruhnya dapat disambung kanan-kiri menjadi بَخِلَ.',
        ],
        rulesAndFormulas: [
          'Ingat makhraj utama: Dua Bibir (Asy-Syafatain) = ب، م، و، ف | Tenggorokan (Al-Halq) = ء، هـ، ع، ح، غ، خ.',
        ],
        thinkingPattern:
          'Ucapkan huruf Arabnya sambil merasakan bagian mulut mana yang bergerak: jika dua bibir merapat (Ba’, Mim) maka Asy-Syafatain; jika getaran di tenggorokan maka Al-Halq.',
      },
      {
        id: 'pai-bab-2',
        title: 'Bab 2 · Mari Mengenal Allah Swt. (Empat Asmaulhusna)',
        summary:
          'Memahami arti, bukti kebesaran Allah Swt., dan cara meneladani empat Asmaulhusna: Al-Hafiiz, Al-Waliy, Al-‘Aliim, dan Al-Khabiir.',
        keyConcepts: [
          'Al-Hafiiz (Allah Maha Memelihara): bukti nyatanya peredaran matahari, bulan, dan bumi tetap teratur tanpa bertabrakan. Diteladani dengan merawat tanaman dan menjaga kebersihan lingkungan.',
          'Al-Waliy (Allah Maha Melindungi): diteladani dengan berdoa memohon keselamatan kepada Allah Swt. saat menghadapi bahaya atau cuaca buruk.',
          'Al-‘Aliim (Allah Maha Mengetahui): Allah mengetahui perbuatan tampak maupun tersembunyi. Diteladani dengan tidak menyontek saat ujian meski tidak diawasi guru.',
          'Al-Khabiir (Allah Maha Teliti): diteladani dengan memeriksa kembali seluruh jawaban ujian secara cermat sebelum dikumpulkan.',
        ],
        rulesAndFormulas: [
          'Pasangan arti 4 Asmaulhusna: Al-Hafiiz = Maha Memelihara · Al-Waliy = Maha Melindungi · Al-‘Aliim = Maha Mengetahui · Al-Khabiir = Maha Teliti.',
        ],
        thinkingPattern:
          'Hubungkan perilaku tokoh dengan makna Asmaulhusna: merawat alam = Memelihara (Al-Hafiiz); minta keselamatan = Melindungi (Al-Waliy); jujur tak menyontek = Mengetahui (Al-‘Aliim); cek ulang soal = Teliti (Al-Khabiir).',
      },
      {
        id: 'pai-bab-3',
        title: 'Bab 3 · Ayo Berperilaku Terpuji',
        summary:
          'Membiasakan akhlak mulia dalam keluarga dan pergaulan di sekolah: kasih sayang, empati, bertutur kata lembut, dan kejujuran.',
        keyConcepts: [
          'Kasih sayang kepada keluarga: berpamitan, mencium tangan, dan mengucap salam dengan ramah kepada ayah dan ibu.',
          'Kasih sayang kepada teman sebaya: bermain dan belajar rukun tanpa membeda-bedakan suku atau warna kulit.',
          'Empati: ikut merasakan kesedihan orang lain dan tergerak menolong, seperti menjenguk serta mendoakan teman yang sedang sakit.',
          'Bertutur kata lembut: berbicara ramah dan santun agar tidak menyinggung perasaan atau menyakiti hati teman.',
          'Jujur: mengembalikan uang yang ditemukan di halaman sekolah kepada guru piket; manfaatnya dipercaya orang lain, hati tenang, dan disayang Allah Swt.',
        ],
        rulesAndFormulas: [
          'Ciri perilaku terpuji (akhlak mahmudah): menjaga hati sesama, jujur dalam amanah, dan peduli saat teman kesusahan.',
        ],
        thinkingPattern:
          'Cari kata kunci perbuatan: ikut merasakan sedih & menolong = Empati; mengembalikan barang temuan = Jujur; pamit mencium tangan orang tua = Kasih sayang keluarga.',
      },
      {
        id: 'pai-bab-4',
        title: 'Bab 4 · Alhamdulillah, Aku Bisa Salat',
        summary:
          'Memahami panggilan azan, syarat sah muazin, iqamah, ketentuan salat fardu 17 rakaat, serta gerakan tuma’ninah dalam salat.',
        keyConcepts: [
          'Azan adalah seruan pemberitahuan bahwa waktu salat fardu telah tiba. Orang yang azan disebut muazin, dan yang mendengarkan disebut mustami’.',
          'Syarat sah menjadi muazin: beragama Islam, berakal sehat, mumayiz (sudah dapat membedakan baik dan buruk) atau balig, dan laki-laki.',
          'Bacaan khusus azan Subuh setelah "Hayya ‘alal-falah": "Ash-shalatu khairum minan-naum" artinya salat itu lebih baik daripada tidur.',
          'Iqamah dikumandangkan bilal sebagai tanda bahwa salat berjamaah akan segera dimulai.',
          'Tuma’ninah adalah diam berhenti sejenak dengan tenang dan tertib saat rukuk, i’tidal, sujud, dan duduk di antara dua sujud.',
        ],
        rulesAndFormulas: [
          'Total salat fardu = 17 rakaat sehari semalam: Subuh (2) + Zuhur (4) + Asar (4) + Magrib (3, saat matahari terbenam hingga hilangnya mega merah) + Isya (4) = 17.',
        ],
        thinkingPattern:
          'Bedakan Azan (pemberitahuan waktu salat tiba) dengan Iqamah (tanda salat berjamaah segera dimulai). Ingat Magrib dikerjakan saat matahari terbenam sebanyak 3 rakaat.',
      },
      {
        id: 'pai-bab-5',
        title: 'Bab 5 · Asyiknya Belajar Kisah Nabi Nuh a.s.',
        summary:
          'Meneladani kesabaran, kerja keras, dan keteguhan iman Nabi Nuh a.s. saat berdakwah kepada kaum Bani Rasib dan menghadapi cobaan banjir besar.',
        keyConcepts: [
          'Nabi Nuh a.s. putra Lamik adalah rasul pertama yang diutus Allah Swt. ke bumi (nabi pertama adalah Nabi Adam a.s.) untuk mengajak kaum Bani Rasib menyembah Allah Swt.',
          'Nabi Nuh a.s. mendapat gelar Rasul Ulul Azmi karena keteguhan hati, kesabaran, dan ketabahan luar biasa selama 950 tahun berdakwah.',
          'Putra kandung Nabi Nuh a.s. yang membangkang, menolak naik kapal, dan tenggelam bersama kaum kafir bernama Kan’an.',
          'Membuat bahtera/kapal besar di atas bukit menunjukkan sifat kerja keras dan ketaatan penuh kepada perintah Allah Swt.',
          'Penumpang bahtera selamat dari banjir besar karena mereka beriman dan taat kepada Allah Swt. Di sekolah, siswa meneladani kesabaran Nabi Nuh a.s. dengan tidak mudah marah saat diejek teman.',
        ],
        rulesAndFormulas: [
          'Lima Rasul Ulul Azmi: Nabi Nuh a.s., Nabi Ibrahim a.s., Nabi Musa a.s., Nabi Isa a.s., dan Nabi Muhammad saw.',
        ],
        thinkingPattern:
          'Ingat fakta kunci kisah Nabi Nuh a.s.: Kaum = Bani Rasib, Putra yang ingkar = Kan’an, Gelar = Ulul Azmi, Sikap teladan = sabar & kerja keras.',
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
        title: 'Kisah Keteladanan Nabi Nuh a.s.',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/Nuh',
      },
    ],
  },
  {
    subjectId: 'pjok',
    overview:
      'Buku Panduan Guru PJOK Kelas 2 SD Kurikulum Merdeka (Kemendikbudristek): Gerak Dasar Lokomotor, Gerak Nonlokomotor, Gerak Manipulatif, Fair Play & Kolaborasi Tim, serta Kecepatan, Kelentukan, dan Keseimbangan.',
    chapters: [
      {
        id: 'pjok-bab-1',
        title: 'Unit 1 · Aktivitas Pola Gerak Dasar Lokomotor',
        summary:
          'Gerak lokomotor adalah gerakan tubuh yang berpindah dari satu tempat ke tempat lain seperti berjalan, berlari, melompat, dan merangkak.',
        keyConcepts: [
          'Ciri utama gerak lokomotor: seluruh tubuh berpindah tempat dari satu titik ke titik lainnya.',
          'Contoh kegiatan pemanasan/permainan lokomotor: berlari kejar-kejaran di lapangan dan permainan "Petualang Cilik" (berlari melewati rintangan ban bekas, melompati tali rendah, dan merangkak di bawah palang).',
        ],
        rulesAndFormulas: [
          'Lokomotor = BERPINDAH tempat (lari, jalan, lompat, merangkak).',
        ],
        thinkingPattern:
          'Bayangkan posisi kakinya: jika dari titik A berpindah ke titik B, itu pasti gerak lokomotor!',
      },
      {
        id: 'pjok-bab-2',
        title: 'Unit 2 · Aktivitas Pola Gerak Dasar Nonlokomotor',
        summary:
          'Gerak nonlokomotor adalah gerakan menggerakkan anggota tubuh atau menahan pose tubuh di tempat tanpa berpindah posisi.',
        keyConcepts: [
          'Contoh gerak dasar nonlokomotor saat pemanasan: mengayun kedua lengan, meliukkan badan ke kanan dan ke kiri, membungkukkan badan, dan memutar persendian kepala di tempat.',
          'Permainan "Patung Ajaib": saat musik/aba-aba berhenti, siswa langsung diam mematung menahan pose dengan seimbang di tempat (melatih kontrol gerak nonlokomotor dan keseimbangan tubuh).',
        ],
        rulesAndFormulas: [
          'Nonlokomotor = DI TEMPAT tanpa berpindah posisi dan tanpa memainkan objek/alat.',
        ],
        thinkingPattern:
          'Kata kuncinya "tidak berpindah tempat" atau "di tempat" (mengayun lengan, meliuk, membungkuk, atau mematung di tempat).',
      },
      {
        id: 'pjok-bab-3',
        title: 'Unit 3 · Gerak Manipulatif, Fair Play & Kolaborasi Tim',
        summary:
          'Menguasai gerak dasar manipulatif memakai objek seperti bola serta menanamkan sportivitas (fair play) dan kerja sama regu dalam permainan tradisional maupun olahraga tim.',
        keyConcepts: [
          'Gerak Manipulatif: keterampilan menggerakkan tubuh sambil memainkan atau mengendalikan objek/benda (melempar bola ke susunan kaleng dalam permainan "Bola Kaleng", menangkap bola dalam "Menangkap Sang Pemburu", menendang, dan memukul bola).',
          'Fair play (sportivitas): saat menang tetap rendah hati dan tidak mengejek lawan; saat kalah berlapang dada dan memberi selamat kepada pemenang.',
          'Strategi kolaborasi (kerja sama tim): permainan "Menara Gelas", "Hadang / Gobak Sodor" (melatih fair play menaati garis dan kerja sama tim), "Tangkap Ekorku", bola tangan, dan kasti.',
        ],
        rulesAndFormulas: [
          'Tiga gerak dasar olahraga: (1) Nonlokomotor (diam di tempat), (2) Lokomotor (berpindah tempat), (3) Manipulatif (memakai benda/bola).',
        ],
        thinkingPattern:
          'Jika gerakan memakai bola, pemukul, atau sasaran lempar, itu Gerak Manipulatif. Untuk soal sikap, pilih jawaban yang rendah hati, jujur, dan kompak bersama tim.',
      },
      {
        id: 'pjok-bab-4',
        title: 'Unit 4 · Kebugaran Jasmani (Kecepatan, Kelentukan & Keseimbangan)',
        summary:
          'Melatih komponen kebugaran jasmani melalui permainan kecepatan reaksi, peregangan kelentukan otot agar terhindar dari cedera, serta keseimbangan statis dan dinamis.',
        keyConcepts: [
          'Kecepatan gerak & reaksi: permainan "Batu-Gunting-Kertas" (Batu = semua jari mengepal rapat; Kertas = lima jari terbuka lebar lurus; Gunting = dua jari huruf V), "Hijau Hitam" (kecepatan reaksi aba-aba dan lari), serta lompat tali/skipping (kecepatan dan kelincahan kaki).',
          'Kelentukan (fleksibilitas): kemampuan sendi dan otot meregang maksimal agar gerak luwes dan terhindar dari cedera. Contohnya: cium lutut (duduk selonjor lutut lurus), sikap kobra (telungkup mengangkat dada), dan sikap kayang (membusur bertumpu tangan dan kaki).',
          'Keseimbangan Statis (diam di tempat): sikap bangau (berdiri satu kaki tangan terentang), sikap pesawat terbang (berdiri satu kaki badan membungkuk sejajar lantai), dan sikap huruf V (duduk mengangkat kedua kaki lurus rapat ke atas).',
          'Keseimbangan Dinamis (sambil berpindah tempat): berjalan lurus meniti garis putih atau balok titian/bangku senam, serta berjalan jinjit lurus membawa buku di kepala.',
        ],
        rulesAndFormulas: [
          'Manfaat olahraga teratur: tubuh sehat, bugar, lincah, dan berkarakter sportif.',
          'Ingat bedanya: Statis = DIAM seimbang · Dinamis = BERGERAK seimbang.',
        ],
        thinkingPattern:
          'Perhatikan kata kerjanya: duduk/berdiri diam = keseimbangan statis; berjalan meniti/jinjit = keseimbangan dinamis; meregang punggung/paha = kelentukan.',
      },
    ],
    sources: [
      {
        title: 'Buku Panduan Guru PJOK Kelas 2 SD Kurikulum Merdeka',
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
      'Buku Pendidikan Pancasila Kelas 2 SD Kurikulum Merdeka (Kemendikbudristek) & Pengayaan Sidoarjo: Bab 1 Aku Patuh Aturan di Keluarga, Bab 2 Garuda Pancasila & Makna Lima Sila, Bab 3 Penerapan Pancasila, serta Sejarah Perumus Dasar Negara.',
    chapters: [
      {
        id: 'pkn-bab-1',
        title: 'Bab 1 · Aku Patuh Aturan di Lingkungan Keluarga',
        summary:
          'Memahami bahwa aturan rumah berlaku bagi seluruh anggota keluarga dan harus ditaati agar suasana rumah bersih, nyaman, tertib, dan rukun.',
        keyConcepts: [
          'Aturan keluarga wajib dipatuhi oleh SELURUH anggota keluarga (ayah, ibu, kakak, dan adik) tanpa terkecuali.',
          'Aturan kebersihan & kerapian: melipat selimut dan merapikan tempat tidur setiap pagi, bekerja bakti menyapu halaman, serta mengembalikan mainan ke kotak setelah bermain.',
          'Aturan sopan santun: berpamitan dan mencium tangan orang tua sebelum berangkat sekolah, serta berbicara lemah lembut kepada kakak dan adik.',
          'Aturan belajar, tidur & makan: tidur tepat waktu agar tubuh segar dan tidak mengantuk di sekolah, mencuci tangan dan berdoa sebelum makan, serta duduk tenang (tidak makan sambil berlari-lari).',
          'Akibat melanggar aturan keluarga: hidup menjadi tidak teratur dan mudah muncul perselisihan.',
        ],
        rulesAndFormulas: [
          'Kunci aturan rumah: patuh aturan -> rumah bersih, aman, tertib, rukun. Melanggar aturan -> kacau dan berselisih.',
        ],
        thinkingPattern:
          'Cocokkan cerita dengan jenis aturannya: merapikan kamar/halaman = kebersihan; pamit salam = sopan santun kepada orang tua; mencuci tangan/duduk tenang saat makan = aturan makan.',
      },
      {
        id: 'pkn-bab-2',
        title: 'Bab 2 · Lambang Negara Garuda Pancasila & Lima Simbol Sila',
        summary:
          'Mengenal perancang Garuda Pancasila, arti semboyan Bhinneka Tunggal Ika, makna jumlah helai bulu kemerdekaan, dan arti lima simbol di dalam perisai.',
        keyConcepts: [
          'Perancang lambang negara Garuda Pancasila pada tahun 1950 adalah Sultan Hamid II dari Pontianak (disempurnakan bersama Presiden Ir. Soekarno).',
          'Semboyan pada pita putih: "Bhinneka Tunggal Ika" (dari Kitab Sutasoma karya Mpu Tantular) artinya berbeda-beda tetapi tetap satu jua.',
          'Perisai di dada Garuda melambangkan perjuangan, pertahanan, dan perlindungan diri bangsa Indonesia.',
          'Jumlah bulu Garuda melambangkan Proklamasi 17 Agustus 1945: masing-masing sayap kanan & kiri = 17 helai (tanggal 17); bulu ekor = 8 helai (bulan ke-8 Agustus); pangkal ekor = 19 & leher = 45 (tahun 1945).',
        ],
        rulesAndFormulas: [
          '5 Simbol Sila: (1) Bintang Emas = Ketuhanan Yang Maha Esa · (2) Rantai Emas (persegi & lingkaran saling berkaitan) = Kemanusiaan yang Adil dan Beradab · (3) Pohon Beringin = Persatuan Indonesia · (4) Kepala Banteng (suka berkumpul) = Kerakyatan/Musyawarah · (5) Padi dan Kapas (pangan & sandang) = Keadilan Sosial.',
        ],
        thinkingPattern:
          'Ingat urutan 17-8-1945 pada bulu Garuda (sayap 17, ekor 8, pangkal ekor 19, leher 45) dan pasangkan kelima gambar perisai sesuai urutannya!',
      },
      {
        id: 'pkn-bab-3',
        title: 'Bab 3 · Aku Berperilaku Pancasila di Sekolah dan Rumah',
        summary:
          'Mengamalkan nilai-nilai setiap sila Pancasila dari sila pertama hingga sila kelima dalam kehidupan sehari-hari anak kelas 2 SD.',
        keyConcepts: [
          'Pengamalan Sila ke-1 (Bintang): berdoa sebelum belajar menurut agama masing-masing, serta menghormati dan tidak mengganggu teman berbeda agama yang sedang beribadah.',
          'Pengamalan Sila ke-2 (Rantai Emas): menolong teman yang terjatuh dan mengantarkannya ke ruang UKS (saling membantu sesama manusia).',
          'Pengamalan Sila ke-3 (Pohon Beringin): kerja sama dan piket membersihkan kelas secara bersama-sama tanpa membeda-bedakan.',
          'Pengamalan Sila ke-4 (Kepala Banteng): bermusyawarah dengan tertib untuk memilih ketua kelas dan menyusun jadwal piket harian.',
          'Pengamalan Sila ke-5 (Padi dan Kapas): hidup hemat dan rajin menabung (bila boros tidak memiliki tabungan masa depan), serta bersikap adil saat berbagi makanan kepada adik dan kakak.',
        ],
        rulesAndFormulas: [
          'Pasangan cepat pengamalan: Doa/ibadah = Sila 1 · Tolong teman jatuh = Sila 2 · Bersatu piket kelas = Sila 3 · Musyawarah = Sila 4 · Hemat/menabung/adil = Sila 5.',
        ],
        thinkingPattern:
          'Cari kata kunci sikap: agama/doa -> Sila 1; menolong teman -> Sila 2; persatuan/piket bersama -> Sila 3; musyawarah/rapat -> Sila 4; menabung/adil berbagi -> Sila 5.',
      },
      {
        id: 'pkn-bab-4',
        title: 'Bab 4 · Pengayaan: Tokoh Perumus Dasar Negara & Panitia Sembilan',
        summary:
          'Mengenal para tokoh pendiri bangsa dalam sidang BPUPKI (29 Mei–1 Juni 1945) dan anggota Panitia Sembilan perumus Piagam Jakarta.',
        keyConcepts: [
          'Tiga tokoh pendiri bangsa yang mengusulkan rumusan dasar negara dalam sidang BPUPKI (29 Mei – 1 Juni 1945): Moh. Yamin, Soepomo, dan Ir. Soekarno.',
          'Drs. Mohammad Hatta adalah Wakil Ketua Panitia Sembilan sekaligus Wakil Presiden RI pertama (khas berkacamata bulat dan peci hitam).',
          'Anggota Panitia Sembilan perumus Piagam Jakarta (22 Juni 1945): Ir. Soekarno (Ketua), Drs. Moh. Hatta (Wakil Ketua), Mr. A.A. Maramis, Abikoesno Tjokrosoejoso, Abdul Kahar Muzakir, H. Agus Salim, Mr. Achmad Soebardjo, K.H. Wahid Hasyim, dan Mr. Moh. Yamin.',
        ],
        rulesAndFormulas: [
          'Bedakan tahun & tugasnya: Perumus dasar negara di BPUPKI (1945) = Moh. Yamin, Soepomo, Ir. Soekarno. Perancang lambang Garuda Pancasila (1950) = Sultan Hamid II.',
        ],
        thinkingPattern:
          'Ingat 3 pengusul BPUPKI secara urut: Moh. Yamin (29 Mei), Soepomo (31 Mei), Ir. Soekarno (1 Juni). Untuk Wakil Ketua Panitia Sembilan, ingat Drs. Mohammad Hatta.',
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
        title: 'Sejarah Sidang BPUPKI & Panitia Sembilan',
        publisher: 'Wikipedia Bahasa Indonesia',
        url: 'https://id.wikipedia.org/wiki/BPUPKI',
      },
    ],
  },
  {
    subjectId: 'seni-rupa',
    overview:
      'Buku Panduan Guru Seni Rupa Kelas 2 SD Kurikulum Merdeka (Kemendikbudristek): Unit 1 Garis & Bidang di Sekitar Kita, Unit 2 Eksplorasi Warna Primer & Sekunder, Unit 3 Karya 2D/3D, Apresiasi & Alat-Bahan, serta Unit 4 Teknik Dussel, Kolase, Cubit, dan Pilin.',
    chapters: [
      {
        id: 'sr-bab-1',
        title: 'Unit 1 · Eksplorasi Garis dan Bidang',
        summary:
          'Mengenal arah garis (vertikal, horizontal, diagonal, zig-zag, lengkung), fungsi garis tepi (kontur), serta membedakan bidang organis dan bidang geometris.',
        keyConcepts: [
          'Arah garis: Vertikal = tegak lurus berdiri (|) seperti batang pohon kelapa; Horizontal = mendatar ke samping (—) seperti tepi meja; Diagonal = miring ke samping (/).',
          'Motif garis pada huruf alfabet: huruf zig-zag patah tajam = N dan Z; huruf bergaris lengkung = C dan D (mudah dikembangkan menjadi gambar bulan sabit).',
          'Kontur (outline): garis paling luar yang membatasi bentuk suatu objek gambar sehingga wujud benda terlihat jelas.',
          'Bidang organis (alami, tidak beraturan): bentuk awan, daun pohon, dan genangan air.',
          'Bidang geometris (beraturan): segitiga (mudah dikembangkan menjadi pohon cemara atau atap), persegi panjang, dan lingkaran.',
        ],
        rulesAndFormulas: [
          'Vertikal = tegak (|) · Horizontal = datar (—) · Diagonal = miring (/) · Kontur = garis tepi luar.',
        ],
        thinkingPattern:
          'Cocokkan benda alam bebas (awan, daun) dengan "organis", dan bentuk terukur beraturan (segitiga, persegi) dengan "geometris".',
      },
      {
        id: 'sr-bab-2',
        title: 'Unit 2 · Teori Warna (Primer, Sekunder, dan Netral)',
        summary:
          'Memahami pembagian warna pokok (primer), hasil pencampuran dua warna primer menjadi warna sekunder, serta kedudukan warna netral hitam dan putih.',
        keyConcepts: [
          'Warna Primer (warna pokok yang tidak dihasilkan dari campuran warna lain): Merah, Kuning, dan Biru.',
          'Warna Sekunder (hasil campuran dua warna primer sama banyak):',
          '  1. Biru + Kuning = Hijau',
          '  2. Merah + Kuning = Oranye (Jingga)',
          '  3. Merah + Biru = Ungu',
          'Putih dan hitam BUKAN warna primer, melainkan termasuk warna netral (akromatik).',
        ],
        rulesAndFormulas: [
          'Rumus campuran warna: B + K = Hijau · M + K = Oranye · M + B = Ungu.',
        ],
        thinkingPattern:
          'Ingat 3 warna primer "Me-Ku-Bi" (Merah, Kuning, Biru). Putih dan hitam selalu diingat sebagai warna netral!',
      },
      {
        id: 'sr-bab-3',
        title: 'Unit 3 · Karya 2D & 3D, Apresiasi, Ide ATM, Alat & Pewarna',
        summary:
          'Membedakan karya dua dimensi dan seni rupa terapan, menggali ide dengan teknik ATM, memberi apresiasi santun, serta mengenal alat berkarya dan jenis pewarna.',
        keyConcepts: [
          'Karya 2 dimensi (lukisan, poster, gambar kupu-kupu di kertas): berbentuk datar, hanya memiliki panjang dan lebar, dan hanya dapat dilihat dari arah depan.',
          'Seni Rupa Terapan: karya seni yang indah sekaligus memiliki fungsi pakai sehari-hari (piring keramik, tas anyaman, kursi ukir).',
          'Tujuan utama berkarya seni rupa: sarana mengekspresikan diri, perasaan, pikiran, dan imajinasi. Tiap orang berimajinasi berbeda saat melihat awan karena pengalaman dan daya khayalnya berbeda.',
          'Apresiasi seni rupa: kegiatan mengamati, menikmati, menghargai, dan menilai karya seni dengan memberi komentar yang sopan dan memuji kelebihan karya teman.',
          'Teknik ATM (Amati, Tiru, Modifikasi): cara mudah menggali ide baru dari karya yang sudah ada.',
        ],
        rulesAndFormulas: [
          'Alat berkarya (tidak habis dipakai): pensil grafit (mudah dihapus), penghapus, kuas, gunting, penggaris. Bahan (habis dipakai): kertas, lem, cat, tanah liat.',
          'Pewarna Kering (padat tanpa air): pensil warna, krayon, pastel minyak. Pewarna Basah: cat air, cat poster, tinta bak, cat akrilik.',
        ],
        thinkingPattern:
          'Bedakan Alat (tahan lama seperti gunting & pensil) vs Bahan (habis dipakai). Untuk teknik ATM: Amati -> Tiru -> Modifikasi menjadi karya baru!',
      },
      {
        id: 'sr-bab-4',
        title: 'Unit 4 · Bahan Lunak & Teknik Berkarya (Dussel, Kolase, Cubit, Pilin)',
        summary:
          'Mengenal bahan lunak alami dan buatan (playdough), teknik menggosok/menghapus arsiran, kolase campuran bahan, serta teknik membentuk karya 3D dari tanah liat.',
        keyConcepts: [
          'Adonan playdough buatan sendiri memakai tepung terigu, garam, air, pewarna makanan, dan minyak goreng (berfungsi membuat adonan lentur dan menolak air agar tidak mudah lengket).',
          'Bahan lunak alami yang berasal langsung dari alam: tanah liat.',
          'Teknik Dussel (gosok): menggosokkan goresan pensil atau krayon memakai jari, kapas, tisu, atau gulungan kertas untuk menghasilkan efek gelap-terang atau bayangan yang halus.',
          'Menggambar dengan ujung penghapus di atas arsiran pensil bekerja dengan cara menghapus sebagian lapisan arsir agar muncul area terang—sama seperti menggambar memakai jari di atas kaca jendela yang berdebu.',
          'Teknik Kolase: menempelkan berbagai bahan berbeda jenis (biji-bijian, daun kering, kapas, kain perca) pada satu pola gambar. (Mozaik memakai kepingan bahan yang sejenis).',
        ],
        rulesAndFormulas: [
          'Teknik membentuk tanah liat/plastisin 3D: (1) Teknik Pijat / Cubit (pinching) = menekan & menjepit memakai ibu jari dan jari telunjuk; (2) Teknik Pilin (coiling) = memelintir tanah liat memanjang menyerupai tali untuk menambah tinggi wadah.',
        ],
        thinkingPattern:
          'Cocokkan kata kerja tekniknya: gosok bayangan halus = dussel; hapus sebagian lapisan = penghapus/kaca berdebu; tempel aneka bahan berbeda = kolase; jepit ibu jari-telunjuk = cubit (pinching); pelintir seperti tali = pilin (coiling).',
      },
    ],
    sources: [
      {
        title: 'Buku Panduan Guru Seni Rupa Kelas 2 SD Kurikulum Merdeka',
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
