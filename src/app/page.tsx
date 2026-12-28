import { loadPortfolioData } from "@/lib/content";
import { PortfolioExperience } from "@/components/ui/PortfolioExperience";

export default function HomePage() {
  const data = loadPortfolioData();
  return <PortfolioExperience data={data} />;
}
