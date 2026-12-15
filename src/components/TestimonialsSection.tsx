import { useMemo, useState } from 'react';
import { MENTEE_TESTIMONIALS, type CareerStage } from '../data/practiveData';
import { ImageWithFallback } from './ImageWithFallback';

type StageFilter = 'Semua Tahap' | CareerStage;

const STAGE_FILTERS: StageFilter[] = [
  'Semua Tahap',
  'Mahasiswa Komunikasi',
  'Fresh Graduate',
  'Praktisi Junior',
];

export function TestimonialsSection() {
  const [stageFilter, setStageFilter] = useState<StageFilter>('Semua Tahap');

  const filteredReviews = useMemo(() => {
    if (stageFilter === 'Semua Tahap') return MENTEE_TESTIMONIALS;
    return MENTEE_TESTIMONIALS.filter((item) => item.reviewerStage === stageFilter);
  }, [stageFilter]);

  return (
    <section id="kata-mereka" className="bg-[#F6F1E8] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Portrait & Editorial Anchor */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#3B1C5A]">
                Kata Mereka Tentang PRactive
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-[1.14] tracking-tight text-[#1E102E] [text-wrap:balance]">
                Dampak nyata dari sesi diskusi 1-on-1.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5A4B6C]">
                Pengalaman para mahasiswa komunikasi, lulusan baru, dan praktisi junior yang
                berhasil memecahkan kebuntuan karier serta kasus kerja mereka bersama mentor PRactive.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#3B1C5A]/15 bg-[#EDE7F6] aspect-[3/4]">
              <ImageWithFallback
                src="/src/assets/images/mentor_spotlight_portrait_1797312489594.jpg"
                alt="Potret pemimpin komunikasi korporasi senior mentor PRactive"
                fallbackTitle="Praktisi Kehumasan PRactive"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right: Filterable Mentee Testimonials */}
          <div className="lg:col-span-8">
            {/* Segmented Stage Filter */}
            <div className="flex flex-wrap items-center gap-1.5 pb-6 border-b border-[#3B1C5A]/12">
              {STAGE_FILTERS.map((filter) => {
                const isSelected = stageFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setStageFilter(filter)}
                    className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A] ${
                      isSelected
                        ? 'bg-[#3B1C5A] text-[#E6B44C]'
                        : 'bg-[#C6B7E2]/30 text-[#1E102E] hover:bg-[#C6B7E2]/55'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            {/* Testimonials Grid */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredReviews.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#3B1C5A]/12 bg-white p-6"
                >
                  <div>
                    {/* Clean unboxed metadata with typographic separator */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5A4B6C]">
                      <span className="font-semibold text-[#3B1C5A]">{review.track}</span>
                      <span aria-hidden="true">·</span>
                      <span>Mentor: {review.mentorName}</span>
                    </div>

                    <blockquote className="mt-3 text-sm leading-relaxed text-[#1E102E]">
                      “{review.comment}”
                    </blockquote>

                    <p className="mt-3 text-xs font-medium text-[#3B1C5A]">
                      Hasil: {review.outcome}
                    </p>
                  </div>

                  <footer className="mt-5 border-t border-[#3B1C5A]/10 pt-4 flex items-baseline justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-bold text-[#1E102E]">
                        {review.reviewerName}
                      </p>
                      <p className="text-xs text-[#5A4B6C]">{review.reviewerStage}</p>
                    </div>
                    <span className="font-mono text-xs text-[#5A4B6C] tabular-nums">
                      {review.date}
                    </span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
