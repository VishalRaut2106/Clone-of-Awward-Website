import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import ServiceSummary from "./sections/ServiceSummary";
import Services from "./sections/Services";
import { ReactLenis } from 'lenis/react';

function App() {
  return (
    <ReactLenis root className="relative w-screen min-h-screen overflow-x-auto">
      <div className="relative w-screen min-h-screen overflow-x-hidden">
        <Navbar />
        <Hero />
        <ServiceSummary />
       <Services />
      </div>
    </ReactLenis>
  );
}

export default App;
