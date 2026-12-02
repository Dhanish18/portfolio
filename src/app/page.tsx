import MindAIStage from "@/components/MindAIStage";
import PortfolioSections from "@/components/PortfolioSections";
import WaveMesh from "@/components/ui/wave-mesh";

const WAVE_COLORS: [string, string, string] = ["#06070a", "#c9d6ea", "#f0b37a"];

export default function Home() {
  return (
    <>
      <WaveMesh
        colors={WAVE_COLORS}
        crests
        className="wave-bg"
      />
      <main className="relative z-[1]">
        <MindAIStage />
        <PortfolioSections />
      </main>
    </>
  );
}
