import { useState } from "react";
import { motion } from "framer-motion";
import projects from "../Json/projects.json";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const cardAnim = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerParent = {
  visible: { transition: { staggerChildren: 0.2 } }
};

const modalAnim = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } }
};

const Projects = () => {
  const [openImage, setOpenImage] = useState(null);

  const handleOpenSite = (url) => {
    if (url) window.open(url, "_blank");
  };

  return (
    <section id="projects" className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 sm:text-center">
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <motion.h2
          className="text-3xl text-blue-800 text-center mb-10 pb-2 inline-block mx-auto"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>

        {/* GRID WITH STAGGER */}
        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardAnim}
              className="bg-white rounded-lg shadow-xl overflow-hidden transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl"
            >
              {/* IMAGE */}
              <motion.div
                className="w-full h-48 bg-black flex items-center justify-center cursor-pointer relative"
                onClick={() => setOpenImage(project.image)}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-white text-lg font-semibold">No Image</span>
                )}
              </motion.div>

              {/* CONTENT */}
              {/* CONTENT */}
<div className="p-6">
  <motion.h3
    className="text-xl text-blue-700 mb-2"
    variants={fadeUp}
  >
    {project.name}
  </motion.h3>

  <motion.p
    className="text-gray-600 text-sm"
    variants={fadeUp}
  >
    {project.description}
  </motion.p>

  {/* TOOLS / TECHNOLOGIES USED */}
  {project.tools && project.tools.length > 0 && (
    <motion.p className=" text-blue-700 mt-2" variants={fadeUp}>
      <span className="text-[14px] font-semibold text-gray-700 ">Technologies : </span> {project.tools.join(", ")}
    </motion.p>
  )}

  {project.externalLink && (
    <motion.div variants={fadeUp} className="mt-4">
      <button
        onClick={() => handleOpenSite(project.externalLink)}
        className="text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition duration-200"
      >
        View Project
      </button>
    </motion.div>
  )}
</div>

            </motion.div>
          ))}
        </motion.div>

        {/* MODAL */}
        {openImage && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 cursor-pointer"
            onClick={() => setOpenImage(null)}
            variants={modalAnim}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <motion.img
              src={openImage}
              alt="Project Large View"
              className="max-w-[90%] max-h-[90%] rounded-lg shadow-2xl"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1, transition: { duration: 0.3 } }}
            />
          </motion.div>
        )}

      </div>
    </section>
  );
};

export default Projects;
