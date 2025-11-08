import "./App.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer";
import DifferencesSection from "./components/DifferencesSection";
import IntroSection from "./components/IntroSection";
import TabsSection from "./components/TabsSection";
import FeedbackSection from "./components/FeedbackSection";
import EffectSection from "./components/EffectSection";
import { useState } from "react";
export default function App() {
  const [tab, setTabs] = useState("effect");

  return (
    <>
      <Header />
      <main>
        <IntroSection />
        <TabsSection active={tab} onChange={(current) => setTabs(current)} />
        {tab === "main" && (
          <>
            <DifferencesSection />
          </>
        )}
        {tab === "feedback" && <FeedbackSection />}
        {tab === "effect" && <EffectSection />}
      </main>
      <Footer />
    </>
  );
}
