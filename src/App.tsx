import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import { Showcase, Tutorial } from "./components/Showcase";
import Install from "./components/Install";
import License from "./components/License";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Showcase />
        <Tutorial />
        <Install />
        <License />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
