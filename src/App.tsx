import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import WhyChooseUs from './components/WhyChooseUs';
import CampusLife from './components/CampusLife';
import Admissions from './components/Admissions';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <div className="min-h-screen font-sans bg-school-bg text-school-navy selection:bg-school-navy selection:text-white cursor-none">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <WhyChooseUs />
        <CampusLife />
        <Admissions />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
