import { useRef } from "react";
import AnimetedHeaderSection from "../components/AnimetedHeaderSection";
import { servicesData } from "../constants";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const Services = () => {
  const text = `I build secure, high-performance full-stack apps
    with smooth UX to drive growth 
    not headaches.`;
  return (
    <section
      id="services"
      className="min-h-screen bg-black rounded-t-4xl"
    >
 <AnimetedHeaderSection
        subTitle={"Behind the scene, Beyond the screen"}
        title={"Service"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger ={true}
       
      />

    </section>
  );
};

export default Services;
