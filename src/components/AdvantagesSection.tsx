import { ImageWithFallback } from './ImageWithFallback';

export function AdvantagesSection() {
  return (
    <section id="keunggulan" className="bg-[#F6F1E8] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#3B1C5A]">
            Kenapa Memilih PRactive
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-bold leading-[1.14] tracking-tight text-[#1E102E] [text-wrap:balance]">
            Mentoring kehumasan yang terarah, terukur, dan berbasis studi kasus nyata.
          </h2>
        </div>

        {/* Row 1: Asymmetric Editorial Split (7 cols + 5 cols) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-2xl border border-[#3B1C5A]/15 bg-white">
            <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs font-medium text-[#3B1C5A] tabular-nums">
                  01 · Bedah Kasus Nyata
                </p>
                <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold leading-snug text-[#1E102E]">
                  Bukan sekadar teori kelas. Bawa draf nyatamu ke meja diskusi.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5A4B6C]">
                  Mulai dari penyusunan siaran pers, pitch deck kampanye PR, holding statement saat
                  krisis, hingga simulasi wawancara user di perusahaan multinasional dan startup.
                </p>
              </div>
              <p className="mt-6 text-xs text-[#5A4B6C]">
                Dilengkapi kolom persiapan Brief Kasus sebelum sesi dimulai
              </p>
            </div>
            <div className="sm:col-span-6 min-h-[240px]">
              <ImageWithFallback
                src="/src/assets/images/feature_crisis_workshop_1797312489659.jpg"
                alt="Praktisi PR sedang memberi catatan pada draf media strategy brief dan peta pemangku kepentingan"
                fallbackTitle="Bedah Brief & Strategi PR"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#3B1C5A]/15 bg-[#EDE7F6] p-6 sm:p-8">
            <div>
              <p className="font-mono text-xs font-medium text-[#3B1C5A] tabular-nums">
                02 · Kredibilitas Profesi
              </p>
              <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold leading-snug text-[#1E102E]">
                Terhubung dengan praktisi terafiliasi 8 asosiasi resmi.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A4B6C]">
                Mentor PRactive aktif memimpin tim komunikasi di kementerian, BUMN, korporasi
                Tbk, hingga agensi konsultan di bawah naungan PERHUMAS, APPRI, PRSI, IABC, IPRA,
                FORHUMAS BUMN, BAKOHUMAS, dan ISKI.
              </p>
            </div>
            <div className="mt-6 border-t border-[#3B1C5A]/12 pt-5 flex items-baseline justify-between">
              <span className="font-display text-3xl font-bold text-[#3B1C5A] tabular-nums">
                7–15 thn
              </span>
              <span className="text-xs text-[#5A4B6C]">
                rata-rata pengalaman praktisi
              </span>
            </div>
          </div>
        </div>

        {/* Row 2: Reversed Asymmetric Split (5 cols + 7 cols) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#3B1C5A]/15 bg-[#3B1C5A] p-6 sm:p-8 text-[#F6F1E8]">
            <div>
              <p className="font-mono text-xs font-medium text-[#E6B44C] tabular-nums">
                03 · Rangkuman &amp; Evaluasi
              </p>
              <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold leading-snug">
                Setiap sesi menghasilkan Session Summary tertulis.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F6F1E8]/85">
                Tidak ada insight yang menguap setelah panggilan berakhir. Mentor merangkum catatan
                perbaikan dan langkah tindak lanjut langsung di jadwalmu, disertai sistem ulasan
                mentee yang transparan.
              </p>
            </div>
            <div className="mt-6 border-t border-[#F6F1E8]/15 pt-5 flex items-center justify-between text-xs text-[#E6B44C]">
              <span>Durasi 30, 45, atau 60 menit</span>
              <span>Online &amp; 6 Kota Offline</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-2xl border border-[#3B1C5A]/15 bg-white">
            <div className="sm:col-span-6 min-h-[240px] order-2 sm:order-1">
              <ImageWithFallback
                src="/src/assets/images/feature_media_pitching_1797312489793.jpg"
                alt="Konsultasi tatap muka antara mentor dan mentee kehumasan meninjau pitch deck kampanye PR"
                fallbackTitle="Sesi Tatap Muka & Online"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-between order-1 sm:order-2">
              <div>
                <p className="font-mono text-xs font-medium text-[#3B1C5A] tabular-nums">
                  04 · Format Fleksibel
                </p>
                <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold leading-snug text-[#1E102E]">
                  Pilih diskusi daring atau tatap muka di kotamu.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5A4B6C]">
                  Konsultasi online dari kampus maupun kantor, atau jadwalkan pertemuan tatap muka
                  di Jakarta, Bandung, Surabaya, Medan, Makassar, dan Bali sesuai ketersediaan
                  mentor.
                </p>
              </div>
              <p className="mt-6 text-xs text-[#5A4B6C]">
                Slot waktu WIB terstruktur dari pagi hingga malam hari
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
