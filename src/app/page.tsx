import { Header, Footer } from "@/components/layout";
import {
  HeroSlider,
  TopTrendingSlider,
  LatestAndRankingSection,
  FeaturedTagsSection,
  CompletedSection,
  RecommendedSection,
} from "@/components/sections";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSlider />
        <TopTrendingSlider />
        <LatestAndRankingSection />
        <RecommendedSection />
        <FeaturedTagsSection />
        <CompletedSection />
      </main>
      <Footer />
    </div>
  );
}
