import { motion } from "framer-motion";
import skills from "../Json/skill.json";

const Skill = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  const staggerParent = {
    visible: { transition: { staggerChildren: 0.15 } }
  };

  const SkillCard = ({ image, title, description, category, proficiency }) => {
    return (
      <motion.div
        variants={cardVariant}
        className="
          relative
          w-full
          sm:w-[320px]
          md:w-[380px]
          bg-white border border-gray-200 rounded-2xl shadow-sm 
          p-5 flex flex-col gap-3 transition-all duration-300
          hover:-translate-y-2 hover:shadow-lg hover:border-blue-500 hover:bg-blue-50/30
        "
      >
        {/* CATEGORY LABEL */}
        <span
          className="
            absolute top-3 right-3 
            text-xs sm:text-xs 
            bg-blue-600 text-white 
            py-1 px-3 rounded-full 
            shadow-sm font-medium
          "
        >
          {category}
        </span>

        {/* IMAGE */}
        <motion.div 
          className="flex justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, transition: { duration: 0.5 } }}
        >
          <img src={image} alt={title} className="w-14 h-14 object-contain" />
        </motion.div>

        {/* TITLE */}
        <h3 className="text-lg font-semibold text-gray-800 text-center">
          {title}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-gray-600 text-sm leading-snug text-center">
          {description}
        </p>

        {/* PROFICIENCY BAR */}
        <div className="mt-1">
          <p className="text-sm font-medium text-gray-700 mb-1">Proficiency</p>

          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <motion.div
              className="bg-blue-600 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${proficiency}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      
      {/* TITLE ANIMATION */}
      <motion.h2
        className="text-blue-800 text-3xl mb-10 font-Nunito"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        My Skills
      </motion.h2>

      {/* GRID WITH STAGGER */}
      <motion.div
        className="w-full max-w-[1200px] flex flex-wrap justify-center gap-6"
        variants={staggerParent}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skills.map((skill, index) => (
          <SkillCard key={index} {...skill} />
        ))}
      </motion.div>

    </div>
  );
};

export default Skill;
