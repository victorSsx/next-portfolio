import { BudgetSection } from "./components/BudgetSection";
import { FreeToolsSection } from "./components/FreeToolsSection";
import { HeroSection } from "./components/HeroSection";
import { ProcessSection } from "./components/ProcessSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";

export default function Home() {
  return (
    <main className="next-portfolio">
      <HeroSection />
      <SkillsSection />
      <ProjectsSection limit={7} showAllLink showFilter />
      <FreeToolsSection />
      <BudgetSection estimateOnly />
      <ProcessSection />
    </main>
  );
}
