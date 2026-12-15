import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, PRACTIVE_APP_URL } from '../data/practiveData';

export function FaqAndCtaSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [email, setEmail] = useState('');
  const [topicNote, setTopicNote] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((current) => (current === id ? null : id));
  };

  const handleQuickBriefSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Masukkan alamat email aktif yang valid (contoh: nama@email.com).');
      return;
    }

    if (topicNote.trim().length < 8) {
      setFormError('Tuliskan minimal 1 kalimat singkat mengenai topik PR yang ingin didiskusikan.');
      return;
    }

    setFormError('');
    setIsSubmitted(true);
  };

  return (
    <>
      {/* FAQ Section — Modeled on Bibit.id clarity */}
      <section id="faq" className="bg-[#EDE7F6]/65 py-16 sm:py-24 border-t border-[#3B1C5A]/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold text-[#3B1C5A]">
              Pertanyaan yang Sering Diajukan
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-[1.15] tracking-tight text-[#1E102E] [text-wrap:balance]">
              Segala hal tentang mentoring di PRactive.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#3B1C5A]/12 rounded-2xl border border-[#3B1C5A]/12 bg-[#F6F1E8] px-6 sm:px-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => handleToggleFaq(item.id)}
                    className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A] rounded"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#1E102E]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#3B1C5A] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#5A4B6C] pr-6">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Conversion & Brief Prep Section */}
      <section className="bg-[#3B1C5A] py-16 sm:py-20 text-[#F6F1E8]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#E6B44C]">
                Mulai Perjalanan Kehumasanmu
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3.5vw,2.85rem)] font-bold leading-[1.12] tracking-tight text-[#F6F1E8] [text-wrap:balance]">
                Siap membedah kasus kehumasan pertamamu bersama mentor?
              </h2>
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#F6F1E8]/85">
                Daftar gratis sebagai mentee di aplikasi PRactive, pilih praktisi dari 12 jalur
                spesialisasi, dan amankan jadwal konsultasi 1-on-1 minggu ini.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={PRACTIVE_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E6B44C] px-6 py-3.5 text-sm sm:text-base font-bold text-[#1E102E] hover:bg-[#D4A138] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6B44C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3B1C5A]"
                >
                  <span>Buka Aplikasi PRactive</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <span className="text-xs sm:text-sm text-[#F6F1E8]/75">
                  Tersedia sesi Online &amp; Tatap Muka di 6 kota
                </span>
              </div>
            </div>

            {/* Interactive Brief Prep & Email Reminder Card */}
            <div className="lg:col-span-5 rounded-2xl bg-[#F6F1E8] p-6 sm:p-7 text-[#1E102E]">
              {isSubmitted ? (
                <div className="space-y-4 py-2">
                  <div className="flex items-center gap-2.5 text-[#3B1C5A]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold">
                      Draf Brief Tersimpan
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#5A4B6C]">
                    Catatan persiapan untuk <strong className="text-[#1E102E]">{email}</strong>{' '}
                    siap digunakan. Lanjutkan ke aplikasi PRactive untuk memilih jadwal mentor
                    pilihanmu.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={PRACTIVE_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#3B1C5A] px-4 py-2.5 text-sm font-semibold text-[#E6B44C] hover:bg-[#2C1444] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Lanjut ke PRactive</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setEmail('');
                        setTopicNote('');
                      }}
                      className="rounded-lg px-3 py-2 text-xs font-semibold text-[#3B1C5A] hover:bg-[#C6B7E2]/35 transition-colors"
                    >
                      Ubah Draf
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickBriefSubmit} noValidate className="space-y-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#1E102E]">
                      Siapkan Draf Brief Singkat
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5A4B6C]">
                      Catat email dan kebutuhan konsultasimu sebelum masuk ke portal booking PRactive.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="brief-email" className="block text-xs font-semibold text-[#3B1C5A]">
                      Email Aktif
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="mt-1.5 w-full rounded-lg border border-[#3B1C5A]/20 bg-white px-3.5 py-2.5 text-sm text-[#1E102E] placeholder:text-[#5A4B6C]/60 focus:border-[#3B1C5A] focus:outline-none focus:ring-2 focus:ring-[#3B1C5A]/15"
                    />
                  </div>

                  <div>
                    <label htmlFor="brief-topic" className="block text-xs font-semibold text-[#3B1C5A]">
                      Topik atau Kasus yang Ingin Dibedah
                    </label>
                    <textarea
                      id="brief-topic"
                      rows={3}
                      value={topicNote}
                      onChange={(e) => setTopicNote(e.target.value)}
                      placeholder="Contoh: Review draf press release lomba PR nasional atau simulasi interview Tech PR..."
                      className="mt-1.5 w-full rounded-lg border border-[#3B1C5A]/20 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#1E102E] placeholder:text-[#5A4B6C]/60 focus:border-[#3B1C5A] focus:outline-none focus:ring-2 focus:ring-[#3B1C5A]/15"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#3B1C5A] px-4 py-3 text-sm font-semibold text-[#E6B44C] hover:bg-[#2C1444] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A]"
                  >
                    Simpan Persiapan Brief
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#2C1444] py-10 text-[#F6F1E8]/80 border-t border-[#F6F1E8]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-bold text-[#E6B44C]">PRactive</p>
            <p className="mt-1 text-xs text-[#F6F1E8]/70">
              Temukan mentor Kehumasan mu · Platform Mentoring 1-on-1 Indonesia
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <a href="#advisor" className="hover:text-[#E6B44C] transition-colors">
              Advisor
            </a>
            <a href="#keunggulan" className="hover:text-[#E6B44C] transition-colors">
              Keunggulan
            </a>
            <a href="#jalur-pr" className="hover:text-[#E6B44C] transition-colors">
              Jalur PR
            </a>
            <a href="#kata-mereka" className="hover:text-[#E6B44C] transition-colors">
              Kata Mereka
            </a>
            <a href="#faq" className="hover:text-[#E6B44C] transition-colors">
              FAQ
            </a>
            <a
              href={PRACTIVE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#E6B44C] hover:underline"
            >
              Portal PRactive
            </a>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-6 pt-6 border-t border-[#F6F1E8]/10 flex flex-col sm:flex-row justify-between gap-2 text-xs text-[#F6F1E8]/55">
          <span>© 2026 PRactive. Seluruh hak cipta dilindungi.</span>
          <span>Terhubung dengan praktisi PERHUMAS, APPRI, PRSI, IABC, IPRA, FORHUMAS BUMN, BAKOHUMAS &amp; ISKI.</span>
        </div>
      </footer>
    </>
  );
}
