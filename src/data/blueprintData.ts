import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas 5) Mata Pelajaran Matematika
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal Kurikulum Merdeka Kelas 5
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menentukan nilai tempat dan nilai angka pada bilangan cacah sampai 100.000.',
    indikatorSoal: 'Disajikan bilangan cacah lima angka beserta kartu bilangan, peserta didik dapat menentukan nilai angka pada posisi puluh ribuan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat membaca dan menuliskan lambang bilangan cacah sampai 100.000.',
    indikatorSoal: 'Disajikan nama bilangan cacah sampai seratus ribu, peserta didik dapat menuliskan lambang bilangannya dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat membandingkan dan mengurutkan bilangan cacah sampai 100.000.',
    indikatorSoal: 'Disajikan empat bilangan cacah puluhan ribu secara acak, peserta didik dapat mengurutkannya dari yang terkecil.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan operasi penjumlahan bilangan cacah sampai 100.000.',
    indikatorSoal: 'Disajikan dua bilangan cacah puluhan ribu, peserta didik dapat menghitung hasil penjumlahannya dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan operasi pengurangan bilangan cacah sampai 100.000.',
    indikatorSoal: 'Disajikan dua bilangan cacah puluhan ribu, peserta didik dapat menghitung hasil pengurangannya dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan operasi perkalian bilangan cacah.',
    indikatorSoal: 'Disajikan operasi perkalian bilangan tiga angka dengan satu angka, peserta didik dapat menentukan hasilnya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan operasi pembagian bilangan cacah.',
    indikatorSoal: 'Disajikan operasi pembagian bilangan ribuan dengan satu angka, peserta didik dapat menentukan hasil baginya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan masalah kontekstual yang melibatkan operasi perkalian bilangan cacah dan satuan lusin.',
    indikatorSoal: 'Disajikan narasi dan gambar pembelian buku tulis dalam satuan lusin beserta harga satuan, peserta didik dapat menghitung total uang yang harus dibayar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan masalah sehari-hari yang melibatkan penjumlahan dan pengurangan bilangan cacah sampai 100.000.',
    indikatorSoal: 'Disajikan data dan ilustrasi produksi botol air mineral selama dua bulan serta jumlah yang terjual, peserta didik dapat menghitung sisa botol yang belum terjual.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Aljabar',
    tujuanPembelajaran: 'Peserta didik dapat mengisi nilai yang belum diketahui dalam sebuah kalimat matematika penjumlahan bilangan cacah.',
    indikatorSoal: 'Disajikan operasi penjumlahan rumpang bilangan puluhan ribu, peserta didik dapat menentukan bilangan pengisi yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menentukan kelipatan persekutuan dua bilangan dalam batas tertentu.',
    indikatorSoal: 'Disajikan dua bilangan satu angka, peserta didik dapat menentukan kelipatan persekutuan keduanya yang kurang dari 50.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menentukan Faktor Persekutuan Terbesar (FPB) dari dua bilangan.',
    indikatorSoal: 'Disajikan dua bilangan puluhan, peserta didik dapat menentukan FPB kedua bilangan tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menentukan Kelipatan Persekutuan Terkecil (KPK) dari dua bilangan.',
    indikatorSoal: 'Disajikan dua bilangan puluhan, peserta didik dapat menentukan KPK kedua bilangan tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menentukan faktorisasi prima dari suatu bilangan cacah.',
    indikatorSoal: 'Disajikan bilangan dua angka dan ilustrasi pohon faktor, peserta didik dapat menentukan bentuk faktorisasi primanya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menentukan FPB dari tiga bilangan.',
    indikatorSoal: 'Disajikan tiga bilangan dua angka, peserta didik dapat menentukan FPB dari ketiga bilangan tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menentukan KPK dari tiga bilangan.',
    indikatorSoal: 'Disajikan tiga bilangan dua angka, peserta didik dapat menentukan KPK dari ketiga bilangan tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menerapkan konsep KPK untuk menyelesaikan masalah waktu kejadian bersamaan.',
    indikatorSoal: 'Disajikan narasi dan gambar dua lampu yang menyala berkala serta waktu mulai bersamaan, peserta didik dapat menentukan pukul berapa kedua lampu menyala bersama lagi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menerapkan konsep FPB untuk menyelesaikan masalah pembagian barang sama banyak.',
    indikatorSoal: 'Disajikan gambar dan jumlah dua jenis buah yang akan dikemas sama banyak, peserta didik dapat menentukan jumlah kantong plastik terbanyak yang dapat dibuat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat mengidentifikasi bilangan prima.',
    indikatorSoal: 'Disajikan beberapa kelompok bilangan, peserta didik dapat memilih kelompok yang seluruh anggotanya merupakan bilangan prima.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menganalisis hubungan antara FPB, KPK, dan hasil kali dua bilangan.',
    indikatorSoal: 'Disajikan nilai FPB, KPK, dan salah satu bilangan, peserta didik dapat menentukan nilai bilangan lainnya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menentukan pecahan yang senilai menggunakan model gambar maupun perhitungan.',
    indikatorSoal: 'Disajikan pecahan sederhana beserta model batang pecahan, peserta didik dapat menentukan pecahan lain yang senilai.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan operasi penjumlahan dua pecahan berpenyebut sama.',
    indikatorSoal: 'Disajikan operasi penjumlahan dua pecahan berpenyebut sama dengan gambar batang pecahan, peserta didik dapat menentukan hasilnya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan operasi penjumlahan dua pecahan berpenyebut berbeda.',
    indikatorSoal: 'Disajikan operasi penjumlahan dua pecahan berbeda penyebut, peserta didik dapat menentukan hasil penjumlahannya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan operasi pengurangan dua pecahan berpenyebut berbeda.',
    indikatorSoal: 'Disajikan operasi pengurangan dua pecahan berbeda penyebut, peserta didik dapat menentukan hasil pengurangannya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan operasi penjumlahan pecahan campuran berpenyebut sama.',
    indikatorSoal: 'Disajikan operasi penjumlahan dua pecahan campuran beserta gambar model pecahan, peserta didik dapat menentukan hasilnya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan operasi pengurangan pecahan campuran berpenyebut sama.',
    indikatorSoal: 'Disajikan operasi pengurangan dua pecahan campuran berpenyebut sama, peserta didik dapat menentukan hasilnya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan operasi hitung campuran penjumlahan dan pengurangan pecahan berpenyebut sama.',
    indikatorSoal: 'Disajikan tiga pecahan berpenyebut sama dengan operasi tambah dan kurang, peserta didik dapat menentukan hasil akhirnya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan penjumlahan pecahan sederhana berpenyebut berbeda dengan bantuan diagram lingkaran.',
    indikatorSoal: 'Disajikan operasi penjumlahan 1/2 dan 1/4 beserta diagram lingkaran pecahan, peserta didik dapat menentukan hasilnya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan soal cerita pengurangan pecahan dalam kehidupan sehari-hari.',
    indikatorSoal: 'Disajikan soal cerita dan gambar pemakaian gula pasir dalam satuan pecahan kilogram, peserta didik dapat menghitung sisa gula pasir.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Bilangan',
    tujuanPembelajaran: 'Peserta didik dapat menyelesaikan soal cerita penjumlahan pecahan dalam kehidupan sehari-hari.',
    indikatorSoal: 'Disajikan soal cerita dan gambar panjang pita dalam satuan pecahan meter, peserta didik dapat menghitung panjang pita seluruhnya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu menerapkan konsep materi ${q.topic} dalam menyelesaikan permasalahan matematika.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus masalah tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('bilangan') || t.includes('pecahan') || t.includes('fpb') || t.includes('kpk') || t.includes('pangkat')) {
    return 'Bilangan';
  }
  if (t.includes('lingkaran') || t.includes('bangun datar') || t.includes('kubus') || t.includes('geometri') || t.includes('layang')) {
    return 'Geometri';
  }
  if (t.includes('debit') || t.includes('volume') || t.includes('kecepatan') || t.includes('jarak')) {
    return 'Pengukuran';
  }
  if (t.includes('skala') || t.includes('perbandingan') || t.includes('diskon') || t.includes('bruto') || t.includes('aritmatika')) {
    return 'Aljabar';
  }
  if (t.includes('statistika') || t.includes('diagram') || t.includes('mean') || t.includes('modus') || t.includes('median')) {
    return 'Analisis Data dan Peluang';
  }
  return 'Bilangan';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    // Elemen
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    // Level
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    // Diff
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
