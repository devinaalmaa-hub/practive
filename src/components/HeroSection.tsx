import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_STATS, PRACTIVE_APP_URL } from '../data/practiveData';
import { ImageWithFallback } from './ImageWithFallback';

export function HeroSection() {
  return (
    <section className="bg-[#F6F1E8] pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold tracking-wide text-[#3B1C5A]">
              Platform Mentoring Kehumasan Indonesia
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#1E102E] [text-wrap:balance]">
              Temukan mentor{' '}
              <span className="text-[#3B1C5A] underline decoration-[#E6B44C] decoration-4 underline-offset-4">
                Kehumasan
              </span>{' '}
              mu.
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#5A4B6C]">
              Konsultasi <strong className="font-semibold text-[#1E102E]">1-on-1</strong> bersama
              praktisi senior dari Kementerian, BUMN, FMCG, hingga Agensi PR untuk membedah studi
              kasus kehumasan nyata—dari penulisan siaran pers hingga simulasi krisis.
            </p>

            {/* Primary CTA + Secondary Anchor */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PRACTIVE_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B1C5A] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#E6B44C] hover:bg-[#2C1444] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A] focus-visible:ring-offset-2"
              >
                <span>Mulai Konsultasi di PRactive</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#advisor"
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-3 text-sm sm:text-base font-semibold text-[#3B1C5A] hover:bg-[#C6B7E2]/35 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1C5A]"
              >
                <span>Simulasi Pencocokan Mentor</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Quiet Unboxed Metadata */}
            <div className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#5A4B6C]">
              <span>Mahasiswa Komunikasi</span>
              <span aria-hidden="true" className="text-[#3B1C5A]/40">·</span>
              <span>Fresh Graduate</span>
              <span aria-hidden="true" className="text-[#3B1C5A]/40">·</span>
              <span>Praktisi Junior</span>
              <span aria-hidden="true" className="text-[#3B1C5A]/40">·</span>
              <span>Online &amp; Tatap Muka</span>
            </div>
          </div>

          {/* Right Column: Editorial Hero Visual + Single-Elevation Preview Strip */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] overflow-hidden rounded-2xl border border-[#3B1C5A]/15 bg-[#EDE7F6]">
              <ImageWithFallback
                src="/src/assets/images/hero_pr_mentoring_1797312488362.jpg"
                alt="Sesi mentoring kehumasan 1-on-1 antara direktur PR senior dan mentee komunikasi di ruang kerja Jakarta"
                fallbackTitle="Sesi Mentoring 1-on-1 PRactive"
                className="h-full w-full object-cover"
              />
              {/* Measured Contrast Scrim at Bottom Edge */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E102E]/90 via-[#1E102E]/55 to-transparent p-5 sm:p-6 pt-16 text-[#F6F1E8]">
                <p className="text-xs font-medium text-[#E6B44C]">
                  Pratinjau Sesi · Crisis &amp; Media Relations
                </p>
                <p className="mt-1 font-display text-base sm:text-lg font-semibold leading-snug">
                  Bedah draf siaran pers &amp; strategi respons isu langsung bersama praktisi terafiliasi PERHUMAS dan APPRI.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 border-t border-[#3B1C5A]/12 pt-8">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#3B1C5A] tabular-nums">
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-[#1E102E]">{stat.label}</p>
              <p className="text-xs leading-relaxed text-[#5A4B6C]">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
