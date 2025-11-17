import BentoGrid from "@/components/bentogrid";
import AILandingPage from "@/components/hero";
import Marquee from "@/components/marquee-footer";

export default function Home() {
  return (
    <div className="bg-black">
      <AILandingPage />
      <BentoGrid />
      <Marquee />
    </div>
  );
}
