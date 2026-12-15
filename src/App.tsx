/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AdvantagesSection } from './components/AdvantagesSection';
import { FaqAndCtaSection } from './components/FaqAndCtaSection';
import { HeroSection } from './components/HeroSection';
import { MentorAdvisorSection } from './components/MentorAdvisorSection';
import { Navbar } from './components/Navbar';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TracksAndAssociationsSection } from './components/TracksAndAssociationsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F6F1E8] text-[#1E102E]">
      <Navbar />
      <main>
        <HeroSection />
        <MentorAdvisorSection />
        <AdvantagesSection />
        <TracksAndAssociationsSection />
        <TestimonialsSection />
        <FaqAndCtaSection />
      </main>
    </div>
  );
}
