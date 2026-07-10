import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import Quality from "./components/Quality";
import Calendar from "./components/Calendar";
import Footer from "./components/Footer";
import BeforeAfterGallery from "./components/BeforeAfterGallery";
import Hairdo from "./components/Hairdo";

function App() {
  return (
    <div className="bg-base min-h-screen text-ink overflow-x-hidden selection:bg-rose selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <Portfolio />
        <BeforeAfterGallery />
        <Hairdo />
        <Quality />
        <Calendar />
      </main>

      <Footer />
    </div>
  );
}

export default App;
