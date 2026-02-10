import { Link } from "react-router";
import { motion } from "framer-motion";
import trekkingg from '../images/trekkingg.png';
import yuma from '../images/yuma.png';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerParent = {
  visible: { transition: { staggerChildren: 0.2 } }
};

const ProjectHero = () => {
  return (
    <section className="pb-[40px] bg-gray-50">
      <section>

        {/* Main Title */}
        <motion.h2
          className="text-blue-800 text-3xl text-center font-Nunito
                     max-md:mb-[20px] max-sm:mb-[20px]"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Recent projects
        </motion.h2>

        {/* Projects Container */}
        <motion.div
          className="flex justify-center flex-wrap p-[40px] pt-[20px] gap-[60px] 
                     max-md:gap-[40px] max-sm:p-[15px]  max-sm:gap-[40px]"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          {/* Project Box 1 */}
          <motion.div
            variants={fadeUp}
            className="w-[40%] h-[320px] max-md:w-[90%] max-sm:w-[90%] max-sm:h-[160px]"
            style={{
              backgroundImage: `url(${trekkingg})`,
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center"
            }}
          ></motion.div>

          {/* Project Box 2 */}
          <motion.div
            variants={fadeUp}
            className="w-[40%] h-[320px] max-md:w-[90%] max-sm:w-[90%] max-sm:h-[160px]"
            style={{
              backgroundImage: `url(${yuma})`,
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center"
            }}
          ></motion.div>

        </motion.div>

        {/* View All Projects Button */}
        <motion.div
          className="flex justify-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Link to="/projects">
            <button
              className="text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg 
                         text-sm px-4 py-2 text-center transition duration-200
                         max-sm:px-3 max-sm:py-1.5 max-sm:text-xs"
            >
              View All Projects
            </button>
          </Link>
        </motion.div>

      </section>
    </section>
  );
};

export default ProjectHero;
