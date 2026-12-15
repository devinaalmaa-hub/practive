import { useMemo, useState } from 'react';
import { ArrowUpRight, CalendarClock, CheckCircle2, MapPin, Video } from 'lucide-react';
import {
  ADVISOR_FOCUS_OPTIONS,
  MENTOR_ROSTER,
  PRACTIVE_APP_URL,
  type CareerStage,
  type SessionMode,
} from '../data/practiveData';

const CAREER_STAGES: CareerStage[] = [
  'Mahasiswa Komunikasi',
  'Fresh Graduate',
  'Praktisi Junior',
];

const SESSION_MODES: SessionMode[] = ['Semua Mode', 'Online', 'Tatap Muka'];

export function MentorAdvisorSection() {
  const [stage, setStage] = useState<CareerStage>('Mahasiswa Komunikasi');
  const [focusKey, setFocusKey] = useState<string>('Media Relations');
  const [mode, setMode] = useState<SessionMode>('Semua Mode');
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const matchedMentor = useMemo(() => {
    const byFocus = MENTOR_ROSTER.filter((m) => m.focusKey === focusKey);
    const candidates = byFocus.length > 0 ? byFocus : MENTOR_ROSTER;

    if (mode === 'Tatap Muka') {
      const offlineReady = candidates.find(
        (m) => m.modeAvailability === 'Offline' || m.modeAvailability === 'Online & Offline'
      );
      if (offlineReady) return offlineReady;
    }

    if (mode === 'Online') {
      const onlineReady = candidates.find(
        (m) => m.modeAvailability === 'Online' || m.modeAvailability === 'Online & Offline'
      );
      if (onlineReady) return onlineReady;
    }

    return candidates[0];
  }, [focusKey, mode]);

  const activeSlot =
    selectedSlot && matchedMentor.availableTimeSlots.includes(selectedSlot)
      ? selectedSlot
      : matchedMentor.availableTimeSlots[0];

  const topics = matchedMentor.topicsByStage[stage];

  return (
    <section id="advisor" className="bg-[#3B1C5A] py-16 sm:py-24 text-[#F6F1E8]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Bibit Robo-Advisor Style Narrative */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#E6B44C]">
              Smart Mentor Advisor
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-bold leading-[1.14] tracking-tight text-[#F6F1E8] [text-wrap:balance]">
              Bingung memilih mentor PR yang paling relevan?
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F6F1E8]/85">
              Seperti penasihat karier pribadi, PRactive mencocokkan tahap pengalaman dan
              tantangan kasus kehumasanmu langsung dengan praktisi yang sehari-hari menanganinya.
            </p>

            {/* 3 Numbered Editorial Steps */}
            <ol className="mt-8 space-y-6 border-t border-[#F6F1E8]/15 pt-7">
              <li className="space-y-1">
                <p className="font-display text-base font-semibold text-[#E6B44C]">
                  01. Sesuaikan Tahap Kariermu
                </p>
                <p className="text-sm leading-relaxed text-[#F6F1E8]/80">
                  Pendekatan diskusi untuk persiapan lomba kampus tentu berbeda dengan simulasi
                  wawancara kerja atau penanganan isu di kantor.
                </p>
              </li>
              <li className="space-y-1">
                <p className="font-display text-base font-semibold text-[#E6B44C]">
                  02. Pilih Jalur &amp; Mode Konsultasi
                </p>
                <p className="text-sm leading-relaxed text-[#F6F1E8]/80">
                  Pilih dari 12 jalur spesialisasi kehumasan, lalu tentukan apakah kamu ingin sesi
                  Online yang ringkas atau Tatap Muka di 6 kota.
                </p>
              </li>
              <li className="space-y-1">
                <p className="font-display text-base font-semibold text-[#E6B44C]">
                  03. Kirim Brief Sebelum Jam Sesi
                </p>
                <p className="text-sm leading-relaxed text-[#F6F1E8]/80">
                  Setiap booking di PRactive dilengkapi kolom Brief Kasus agar 30–60 menit sesimu
                  langsung fokus pada solusi konkret.
                </p>
              </li>
            </ol>
          </div>

          {/* Right Column: Interactive Mentor Match Simulator */}
          <div className="lg:col-span-7 rounded-2xl bg-[#F6F1E8] p-6 sm:p-8 text-[#1E102E]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#3B1C5A]/12 pb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-[#1E102E]">
                  Simulasi Pencocokan Mentor
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-[#5A4B6C]">
                  Pilih profil dan fokus kasus untuk melihat rekomendasi praktisi PRactive
                </p>
              </div>
              <span className="text-xs font-medium text-[#3B1C5A] tabular-nums">
                {MENTOR_ROSTER.length} profil unggulan
              </span>
            </div>

            {/* Step 1: Career Stage */}
            <div className="mt-5">
              <p className="text-xs font-semibold text-[#3B1C5A]">
                1. Tahap karier saat ini
              </p>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                {CAREER_STAGES.map((item) => {
                  const active = stage === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setStage(item)}
                      className={`rounded-lg px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-colors text-center whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A] ${
                        active
                          ? 'bg-[#3B1C5A] text-[#E6B44C]'
                          : 'bg-[#C6B7E2]/35 text-[#1E102E] hover:bg-[#C6B7E2]/60'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Focus Track */}
            <div className="mt-5">
              <p className="text-xs font-semibold text-[#3B1C5A]">
                2. Fokus kasus kehumasan
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {ADVISOR_FOCUS_OPTIONS.map((option) => {
                  const active = focusKey === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setFocusKey(option.id);
                        setSelectedSlot(null);
                      }}
                      className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A] ${
                        active
                          ? 'bg-[#3B1C5A] text-[#E6B44C]'
                          : 'border border-[#3B1C5A]/15 bg-white text-[#1E102E] hover:border-[#3B1C5A]/45'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Session Mode */}
            <div className="mt-5">
              <p className="text-xs font-semibold text-[#3B1C5A]">
                3. Preferensi mode sesi
              </p>
              <div className="mt-2 inline-flex rounded-lg bg-[#C6B7E2]/35 p-1">
                {SESSION_MODES.map((item) => {
                  const active = mode === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setMode(item)}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A] ${
                        active
                          ? 'bg-[#3B1C5A] text-[#E6B44C]'
                          : 'text-[#1E102E] hover:bg-white/60'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Matched Mentor Result — Whitespace + Hairline Separated (no nested card border clutter) */}
            <div className="mt-7 border-t border-[#3B1C5A]/15 pt-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#3B1C5A] font-display text-base font-bold text-[#E6B44C]"
                  >
                    {matchedMentor.initials}
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-[#1E102E]">
                      {matchedMentor.name}
                    </h4>
                    <p className="text-sm font-medium text-[#3B1C5A]">
                      {matchedMentor.role} · {matchedMentor.organization}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5A4B6C]">
                      <span>{matchedMentor.affiliation}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{matchedMentor.experienceYears} thn pengalaman</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {matchedMentor.rating.toFixed(1)}/5 ({matchedMentor.reviewCount} ulasan)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#5A4B6C]">
                {matchedMentor.bio}
              </p>

              {/* Stage-Tailored Topics */}
              <div className="mt-4">
                <p className="text-xs font-semibold text-[#3B1C5A]">
                  Topik rekomendasi untuk {stage}:
                </p>
                <ul className="mt-2 space-y-1.5">
                  {topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-sm text-[#1E102E]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#3B1C5A]"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mode Availability Note if Tatap Muka requested on Online-only mentor */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5A4B6C]">
                <span className="inline-flex items-center gap-1.5">
                  <Video className="h-3.5 w-3.5 text-[#3B1C5A]" aria-hidden="true" />
                  <span>Mode: {matchedMentor.modeAvailability}</span>
                </span>
                {matchedMentor.offlineAreaHint ? (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#3B1C5A]" aria-hidden="true" />
                    <span>{matchedMentor.offlineAreaHint}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#3B1C5A]" aria-hidden="true" />
                    <span>Sesi Online tersedia nasional</span>
                  </span>
                )}
              </div>

              {/* Selectable WIB Time Slots */}
              <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#3B1C5A]/12 pt-5">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B1C5A]">
                    <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pilih jam konsultasi (WIB):</span>
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {matchedMentor.availableTimeSlots.map((slot) => {
                      const isSelected = activeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-md px-2.5 py-1.5 font-mono text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A] ${
                            isSelected
                              ? 'bg-[#E6B44C] text-[#1E102E] font-semibold'
                              : 'bg-[#C6B7E2]/35 text-[#1E102E] hover:bg-[#C6B7E2]/65'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <a
                  href={PRACTIVE_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B1C5A] px-5 py-3 text-sm font-semibold text-[#E6B44C] hover:bg-[#2C1444] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A] focus-visible:ring-offset-2"
                >
                  <span>Booking {activeSlot} di PRactive</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
