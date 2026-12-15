import { useMemo, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  ASSOCIATIONS,
  PRACTIVE_APP_URL,
  SPECIALTY_TRACKS,
  type TrackCategory,
} from '../data/practiveData';

const TRACK_CATEGORIES: TrackCategory[] = [
  'Semua Jalur',
  'Korporasi & Agensi',
  'Publik & Kebijakan',
  'Digital & Strategi',
];

export function TracksAndAssociationsSection() {
  const [selectedCategory, setSelectedCategory] = useState<TrackCategory>('Semua Jalur');
  const [selectedTrackId, setSelectedTrackId] = useState<string>(SPECIALTY_TRACKS[0].id);
  const [selectedAssocCode, setSelectedAssocCode] = useState<string>(ASSOCIATIONS[0].code);

  const visibleTracks = useMemo(() => {
    if (selectedCategory === 'Semua Jalur') return SPECIALTY_TRACKS;
    return SPECIALTY_TRACKS.filter((track) => track.category === selectedCategory);
  }, [selectedCategory]);

  const activeTrack =
    visibleTracks.find((t) => t.id === selectedTrackId) ?? visibleTracks[0];

  const activeAssoc =
    ASSOCIATIONS.find((a) => a.code === selectedAssocCode) ?? ASSOCIATIONS[0];

  return (
    <section id="jalur-pr" className="bg-[#EDE7F6] py-16 sm:py-24 border-y border-[#3B1C5A]/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#3B1C5A]">
              Eksplorasi 12 Jalur Spesialisasi
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-bold leading-[1.14] tracking-tight text-[#1E102E] [text-wrap:balance]">
              Pilih fokus ilmu kehumasan yang ingin kamu dalami.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori jalur kehumasan"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#F6F1E8] p-1 border border-[#3B1C5A]/12"
          >
            {TRACK_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    const nextFirst =
                      category === 'Semua Jalur'
                        ? SPECIALTY_TRACKS[0]
                        : SPECIALTY_TRACKS.find((t) => t.category === category);
                    if (nextFirst) setSelectedTrackId(nextFirst.id);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A] ${
                    isSelected
                      ? 'bg-[#3B1C5A] text-[#E6B44C]'
                      : 'text-[#5A4B6C] hover:text-[#1E102E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Track Grid + Detail Inspector */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Track List Buttons */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {visibleTracks.map((track) => {
              const isSelected = activeTrack.id === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedTrackId(track.id)}
                  className={`text-left rounded-xl p-4 sm:p-5 transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A] ${
                    isSelected
                      ? 'bg-[#3B1C5A] border-[#3B1C5A] text-[#F6F1E8]'
                      : 'bg-[#F6F1E8] border-[#3B1C5A]/12 text-[#1E102E] hover:border-[#3B1C5A]/40'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold">
                      {track.name}
                    </h3>
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        isSelected ? 'text-[#E6B44C]' : 'text-[#5A4B6C]'
                      }`}
                    >
                      {track.mentorCount} mentor
                    </span>
                  </div>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed line-clamp-2 ${
                      isSelected ? 'text-[#F6F1E8]/80' : 'text-[#5A4B6C]'
                    }`}
                  >
                    {track.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Active Track Detail Panel */}
          <div className="lg:col-span-5 rounded-2xl border border-[#3B1C5A]/15 bg-[#F6F1E8] p-6 sm:p-8">
            <p className="text-xs font-semibold text-[#3B1C5A]">
              {activeTrack.category}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#1E102E]">
              {activeTrack.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5A4B6C]">
              {activeTrack.summary}
            </p>

            <div className="mt-6 border-t border-[#3B1C5A]/12 pt-5">
              <p className="text-xs font-semibold text-[#3B1C5A]">
                Contoh topik konsultasi di jalur ini:
              </p>
              <ul className="mt-3 space-y-2.5">
                {activeTrack.sampleTopics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5 text-sm text-[#1E102E]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3B1C5A]" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#3B1C5A]/12 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#5A4B6C]">Contoh praktisi di jalur ini</p>
                <p className="font-display text-sm font-bold text-[#1E102E]">
                  {activeTrack.featuredMentor}
                </p>
              </div>
              <a
                href={PRACTIVE_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#3B1C5A] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#E6B44C] hover:bg-[#2C1444] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A]"
              >
                <span>Lihat Mentor di PRactive</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Adjacent Proof: 8 Official PR Associations */}
        <div className="mt-16 border-t border-[#3B1C5A]/15 pt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#3B1C5A]">
                Jejaring 8 Asosiasi Profesi Resmi
              </p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#1E102E]">
                Standar etika dan kompetensi praktisi kehumasan Indonesia.
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#5A4B6C] max-w-md">
              Klik nama asosiasi untuk melihat cakupan peran organisasinya dalam ekosistem PRactive.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {ASSOCIATIONS.map((assoc) => {
              const isSelected = activeAssoc.code === assoc.code;
              return (
                <button
                  key={assoc.code}
                  type="button"
                  onClick={() => setSelectedAssocCode(assoc.code)}
                  className={`rounded-lg px-3 py-3 text-center text-xs font-bold transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A] ${
                    isSelected
                      ? 'bg-[#3B1C5A] border-[#3B1C5A] text-[#E6B44C]'
                      : 'bg-[#F6F1E8] border-[#3B1C5A]/12 text-[#3B1C5A] hover:border-[#3B1C5A]/45'
                  }`}
                >
                  {assoc.code}
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl bg-[#F6F1E8] border border-[#3B1C5A]/12 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="font-display text-sm sm:text-base font-bold text-[#1E102E]">
                {activeAssoc.code} — {activeAssoc.fullName}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-[#5A4B6C]">
                {activeAssoc.focus}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
