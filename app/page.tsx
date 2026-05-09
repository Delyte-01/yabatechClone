import Footer from "@/components/footer";
import NavBar from "@/components/navigation";
import TopBar from "@/components/topbar";
import FeaturedCards from "@/feature/about";
import ConnectWithUs from "@/feature/connect";
import HeroSlider from "@/feature/hero";
import NewsSection from "@/feature/news";

export default function Home() {
  return (
    <div>
      <TopBar />
      <NavBar />
      <HeroSlider />
      <FeaturedCards />

      <NewsSection />
      <ConnectWithUs />
      <Footer />
    </div>
  );
}
