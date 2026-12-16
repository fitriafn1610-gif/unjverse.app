export interface CampusEvent {
  id: string;
  title: string;
  organizer: string;
  category: 'Seminar' | 'Festival' | 'Workshop' | 'Kompetisi';
  dateLabel: string;
  dayNumber: number;
  time: string;
  location: string;
  priceLabel: string;
  priceAmount: number;
  spotsLeft: number;
  summary: string;
  pressSummary: string;
}

export const CAMPUS_EVENTS: CampusEvent[] = [
  {
    id: 'evt-seminar-pendidikan',
    title: 'Seminar Nasional Inovasi Pendidikan 2026',
    organizer: 'BEM Universitas Negeri Jakarta',
    category: 'Seminar',
    dateLabel: '18 Des 2026',
    dayNumber: 18,
    time: '09:00 – 12:30 WIB',
    location: 'Gedung Ki Hajar Dewantara Lt. 8, Kampus A',
    priceLabel: 'Gratis',
    priceAmount: 0,
    spotsLeft: 42,
    summary:
      'Diskusi panel bersama praktisi teknologi pendidikan dan akademisi UNJ membahas kurikulum adaptif di era digital.',
    pressSummary:
      'Dihadiri lebih dari 320 mahasiswa lintas fakultas dengan sesi diskusi interaktif dan peluncuran modul riset pedagogi.',
  },
  {
    id: 'evt-art-music-fest',
    title: 'UNJ Art & Music Festival: Harmoni Kampus',
    organizer: 'UKM Kesenian & Musik UNJ',
    category: 'Festival',
    dateLabel: '20 Des 2026',
    dayNumber: 20,
    time: '15:30 – 21:00 WIB',
    location: 'Lapangan Utama Kampus A UNJ',
    priceLabel: 'Rp 35.000',
    priceAmount: 35000,
    spotsLeft: 78,
    summary:
      'Panggung musik mahasiswa, pameran seni rupa instalasi, dan bazar karya kreatif komunitas kampus.',
    pressSummary:
      'Menampilkan 12 penampil band mahasiswa dan 25 stan karya kreatif dengan antusiasme tinggi dari sivitas akademika.',
  },
  {
    id: 'evt-uiux-workshop',
    title: 'Workshop Product & UI/UX Design Sprint',
    organizer: 'KSM Informatika & Komputer UNJ',
    category: 'Workshop',
    dateLabel: '22 Des 2026',
    dayNumber: 22,
    time: '13:00 – 16:30 WIB',
    location: 'Aula Latief Hendraningrat, Gedung Dewi Sartika',
    priceLabel: 'Rp 20.000',
    priceAmount: 20000,
    spotsLeft: 19,
    summary:
      'Kelas praktik merancang purwarupa aplikasi digital kampus dari riset pengguna hingga desain antarmuka responsif.',
    pressSummary:
      'Peserta menghasilkan 18 purwarupa aplikasi solusi kampus yang dipresentasikan langsung di hadapan mentor industri.',
  },
  {
    id: 'evt-business-case',
    title: 'UNJ National EdTech & Social Pitch Competition',
    organizer: 'UKM Kewirausahaan UNJ',
    category: 'Kompetisi',
    dateLabel: '27 Des 2026',
    dayNumber: 27,
    time: '08:30 – 16:00 WIB',
    location: 'GOR Kampus B UNJ',
    priceLabel: 'Rp 50.000',
    priceAmount: 50000,
    spotsLeft: 14,
    summary:
      'Kompetisi gagasan bisnis sosial dan inovasi teknologi pendidikan tingkat mahasiswa nasional.',
    pressSummary:
      'Total 64 tim finalis mempresentasikan solusi berdampak sosial dengan penghargaan pembinaan inkubator kampus.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: 'Download and Open UNJVERSE.',
    description:
      'Akses aplikasi UNJVERSE di perangkatmu dan temukan pusat informasi kegiatan kampus UNJ dalam satu layar.',
  },
  {
    step: 2,
    title: 'Discover Various Campus Events.',
    description:
      'Jelajahi kalender event, seminar fakultas, konser UKM, hingga kompetisi mahasiswa yang selalu diperbarui.',
  },
  {
    step: 3,
    title: 'Choose Your Favorite Events.',
    description:
      'Saring kegiatan sesuai minat, jadwal kuliah, dan organisasi kampus favoritmu dengan cepat.',
  },
  {
    step: 4,
    title: 'Buy Tickets or Save Events.',
    description:
      'Pesan tiket acara berbayar secara praktis atau simpan event gratis agar tidak terlewat pengingatnya.',
  },
  {
    step: 5,
    title: 'Join Events and Create New Experiences.',
    description:
      'Hadiri acara, perluas jaringan komunitas di UNJ, dan ikuti rangkuman dokumentasi lewat Press Release.',
  },
];
