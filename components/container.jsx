import { ProblemStatement } from "@/components/problem-statement"
import { SystemOverview } from "@/components/system-overview"
import { FeaturesGrid } from "@/components/features-grid"
import { CostAnalysis } from "@/components/cost-analysis"

export function Content() {
  return (
    <main className="min-h-screen overflow-x-hidden hide-scroll ">
      <ProblemStatement />
      <SystemOverview />
      <FeaturesGrid />
      <CostAnalysis />
    </main>
  )
}