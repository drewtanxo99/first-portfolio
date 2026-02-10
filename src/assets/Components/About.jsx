import myImage from '../images/myImage2.png';
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } }
};

const staggerParent = {
  visible: { transition: { staggerChildren: 0.2 } }
};

const About = () => {
  return (
    <section className="bg-gray-50 w-full py-10 md:py-16 lg:py-20">
      
      {/* Title */}
      <motion.h2
        className="text-blue-800 text-3xl md:text-4xl text-center font-Nunito mb-12"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>

      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center lg:items-start justify-between gap-10 px-6">

        {/* TEXT SECTION */}
        <motion.div
          className="lg:w-1/2 text-[16px] leading-relaxed text-gray-800 space-y-4"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.p variants={fadeUp}>
            Hi, I'm Tanchhohang Limbu, a passionate Frontend Developer, guitarist, and
            lifelong learner from Taplejung, Nepal, a serene district nestled in the eastern hills.
          </motion.p>

          <motion.p variants={fadeUp}>
            I've always been fascinated by the art of creation, whether it's composing
            melodies on my guitar or crafting digital experiences through code. For me, both
            music and programming share the same rhythm: structure, flow, and emotion.
            One connects with the heart, the other with the mind and I find joy in both.
          </motion.p>

          <motion.p variants={fadeUp}>
            My journey in web development began with curiosity, the urge to build
            something out of nothing but imagination and logic. Over time, I've grown to
            love the process of transforming ideas into interactive designs that not only
            function well but feel intuitive and alive.
          </motion.p>

          <motion.p variants={fadeUp}>
            Outside of code, you'll often find me strumming strings, writing fragments of
            thought, or diving into literature that sparks creativity. I believe that creativity has
            no boundaries, it's just about finding new ways to express what's within.
          </motion.p>

          <motion.p variants={fadeUp}>
            I aim to blend technical precision with artistic expression, creating work that
            reflects both my analytical side as a developer and my soulful side as a musician.
            Every project I take on is a small piece of who I am, a harmony between logic and
            art.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-6">
            <a
              href="https://drive.google.com/file/d/1xYorLvIo1MeEON78QyC0QTxpB6Tmq6xE/view?usp=sharing"
              target="_blank"
              className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-md font-medium block w-max mx-auto lg:mx-0"
            >
              View Resume
            </a>
          </motion.div>
        </motion.div>

        {/* IMAGE SECTION */}
        <motion.div
          className="lg:w-1/2 flex justify-center lg:justify-end"
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <img
            src={myImage}
            alt="profile"
            className="w-[260px] sm:w-[300px] md:w-[340px] lg:w-[360px] xl:w-[400px] object-cover rounded-lg"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
