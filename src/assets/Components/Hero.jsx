import { motion } from "framer-motion";
import myImage from '../images/myImage.png';
import AboutHero from './AboutHero';
import ProjectHero from './ProjectHero';

const Hero = () => {
  return (
    <div>
      <div className="hero bg-gray-50 px-4 sm:px-8 flex flex-col items-center justify-start">

        {/* Intro text */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-xl sm:text-3xl text-blue-800 text-center mt-12"
        >
          Hi, I'm Tanchhohang
        </motion.h2>

        {/* Main titles */}
        <div className="flex flex-col items-center w-full text-center">

          {/* First big title */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-[50px] sm:text-[140px] text-blue-800 font-Nunito leading-[0.9] sm:leading-[1]"
          >
            Frontend Developer
          </motion.h2>

          {/* Second big title */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="text-[36px] sm:text-[140px] text-gray-50 font-Nunito leading-[0.9] sm:leading-[1] 
              text-shadow-[1px_1px_0_#000,-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000]
              mt-1 sm:-mt-4"
          >
            & UI/UX Enthusiast
          </motion.h2>
        </div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="-mt-6 sm:-mt-51"
        >
          <img
            src={myImage}
            alt="myImage"
            className="h-[280px] sm:h-[620px] w-auto object-contain border-b-2 border-blue-800"
          />
        </motion.div>

      </div>

      {/* Other sections */}
      <AboutHero />
      <ProjectHero />
    </div>
  );
};

export default Hero;
