import React, { useState } from "react";
import './App.css';
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const cars = [
  {
    src: "/images/lam1.png",
    color: "#3b1c0a",
    title: "Lamborghini Revuelto",
    tagline: "Unleash Power",
    description: `A groundbreaking V12 hybrid supercar that fuses Lamborghini’s 
                      iconic design with futuristic performance. 
                      Pure adrenaline on every road.`,
    
  },
  {
    src: "/images/lam2.png",
    color: "#0b1d14",
    title: "Lamborghini Temerario",
    tagline: "Fearless Evolution",
    description: `A bold mid-engine hybrid V8 supercar that redefines performance. 
                      With futuristic design and electrifying power, 
                      it’s the next chapter of Lamborghini’s legend.`,

  },

  {
    src: "/images/lam3.png",
    color: "#B8860B",
    title: "Lamborghini Fenomeno",
    tagline: "Sun Chaserr",
    description: `A visionary concept that pushes design to extremes. 
                                      With aggressive aerodynamics and futuristic presence, 
                                      it’s Lamborghini’s bold statement of innovation.`,
   
  },

  {
    src: "/images/lam4.png",
    color: "#191A1A",
    title: "Lamborghini Temerario",
    tagline: "Shadow Speed",
    description: `A bold evolution of a classic, redefining performance. 
                                                      Aggressive styling meets advanced tech for the ultimate ride.`,
    
  },
];

function App() {
  const [current, setCurrent] = useState(0);
  const nextCar = () => {
    setCurrent((prev) => (prev + 1) % cars.length);
  };

  const prevCar = () => {
    setCurrent((prev) => (prev - 1 + cars.length) % cars.length);
  };
  return (
    <motion.div
      className="continer w-full  h-[100vh] 3xl:h-[80vh] relative overflow-hidden flex flex-col text-white bg-custom-gradient "
      animate={{
        background: `
          radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 60%),
          linear-gradient(to right, ${cars[current].color}, ${cars[current].color})
        `,
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
    
      <div className=" flex-1 grid grid-cols-1 lg:grid-cols-[1fr,3fr] relative px-4 lg:px-10 2xl:px-20 items-center">
        <div className="self-center lg:self-start mt-20 relative"> 
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="flex flex-col "
            >
              <h1 className="text-[3rem] lg:text-[2rem] xl:text-[3rem] 2xl:text-[3.2rem] font-[800] w-full lg:w-1/2 mb-4 uppercase ">{cars[current].title}</h1>
              <p className="text-[1rem] lg:text-[1rem] xl:text-[1.2rem] 2xl:text-[1.3rem] font-[400] text-[#926101] ">{cars[current].tagline}</p>
              <p className="text-[1rem] lg:text-[0.8rem] xl:text-[1.1rem] 2xl:text-[1.2rem] mt-4 max-w-[400px] text-[rgba(255, 255, 255, 0.8)] ">{cars[current].description}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative flex justify-center items-center">
          

          <div className="">
            <img src="/images/circle.png" alt="Circle" className="absolute max-w-[400px] md:max-w-[600px] lg:max-w-[600px] top-4 md:top-[84px] lg:top-14 xl:top-0 xl:max-w-[700px] 2xl:max-w-[900px]  left-1/2 -translate-x-1/2 z-10 opacity-80" />
            <div className="absolute bottom-12 md:bottom-[68px] lg:bottom-10 xl:bottom-[86px] 2xl:bottom-16  left-1/3 translate-x-1/2  -translate-y-1/2 bg-[#333] text-white w-[25px] h-[25px] md:w-[30px] md:h-[30px] lg:w-[35px] lg:h-[35px] 2xl:w-[40px] 2xl:h-[40px] 3xl:w-[45px] 3xl:h-[45px]  rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out z-20 hover:bg-[#926101] " onClick={prevCar}>
            <FiChevronLeft size={24} />
          </div>
            <AnimatePresence mode="wait">
              <motion.img
                key={current}
                src={cars[current].src}
                alt={`Lam ${current + 1}`}
                className="drop-shadow-[0px 10px 30px rgba(0, 0, 0, 0.6)] min-w-[600px] md:min-w-[1000px] lg:min-w-[900px] xl:min-w-[1000px] 2xl:min-w-[1200px] top-[40px]  left-1/2 -translate-x-1/2  "
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            </AnimatePresence>
          </div>

          <div className="absolute bottom-12 md:bottom-[74px] lg:bottom-12 xl:bottom-24 2xl:bottom-20 left-2/3 translate-x-1/2  -translate-y-1/2 bg-[#333] text-white w-[25px] h-[25px] md:w-[30px] md:h-[30px] lg:w-[35px] lg:h-[35px] 2xl:w-[40px] 2xl:h-[40px] 3xl:w-[45px] 3xl:h-[45px] rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out z-20 hover:bg-[#926101]" onClick={nextCar}>
            <FiChevronRight size={24} />
          </div>
        </div>

       
      </div>
    </motion.div>
  );
}

export default App;
