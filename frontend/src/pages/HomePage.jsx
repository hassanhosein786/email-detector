import { useEffect, useState } from "react";
import { fetchStats } from "../api/client";
import HeroSection from "../components/HeroSection";
import StatCards from "../components/StatCards";

function HomePage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats().then(setStats).catch(() => setStats(null));
  }, []);

  return (
    <div className="space-y-8">
      <HeroSection />
      <section className="space-y-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300/70">Live metrics</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Portfolio-ready dashboard insights</h2>
        </div>
        <StatCards stats={stats} />
      </section>
    </div>
  );
}

export default HomePage;

