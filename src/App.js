import "./App.css";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Techstack from "./components/Techstack";
import Experience from "./components/Experience";
import WorkProject from "./components/WorkProject";
import Footer from "./components/FooterDown";

function App() {
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 700,
    });
  }, []);

  return (
    <div className="portfolio-app">
      <Navbar />
      <main className="portfolio-main">
        <Home />
        <About />
        <Techstack />
        <Experience />
        <WorkProject />
      </main>
      <Footer />
    </div>
  );
}

export default App;
