import { motion } from "framer-motion";
import { Link } from "react-router";

const AboutHero = () => {
  return (
    <section className="pb-[60px]">

      <section className="bg-gray-50 pt-[60px]">

        {/* Title Animation */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-blue-800 text-3xl text-center font-Nunito"
        >
          About Me
        </motion.h2>

        <div className="flex justify-around items-center pb-[20px] pt-[20px] 
                        max-lg:flex-col max-lg:gap-10 max-lg:text-center">

          {/* LEFT TEXT SECTION ANIM */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-[1000px] text-center flex flex-col gap-[18px] 
                       max-sm:w-[90%] max-lg:w-[80%]"
          >
            <p className="text-slate-600 text-[18px]">
              Hello! I'm Tanchhohang, a passionate Web Designer & Developer dedicated to creating exceptional digital experiences.
              I combine creative design thinking with robust technical skills to build websites.
            </p>

            <p className="text-slate-600 text-[18px]">
              My journey in web development began with a fascination for how design and code work together to create seamless user experiences.
              Today, I combine expertise in modern web technologies, design principles, and user psychology to craft responsive websites
              that not only look stunning but also deliver exceptional performance across all devices.
            </p>
          </motion.div>

        </div>
      </section>
      <div className="flex justify-center">
        <Link to='/about'>
        <button  className="text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg 
                         text-sm px-4 py-2 text-center transition duration-200
                         max-sm:px-3 max-sm:py-1.5 max-sm:text-xs" >More About Me</button>
        </Link>
      </div>
    </section>
  );
};

export default AboutHero;
