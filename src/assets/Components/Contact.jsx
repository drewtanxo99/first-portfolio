import { Mail, Phone, MapPin } from 'lucide-react';
import { motion } from "framer-motion";

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'drewtanxo99@gmail.com',
      href: 'mailto:drewtanxo99@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+977 9764491161',
      href: 'tel:+9779764491161',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Taplejung, Nepal',
      href: 'https://www.google.com/maps?q=Taplejung,Nepal',
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="flex flex-col items-center justify-start px-6 py-18 pb-32 sm:pb-40 md:pb-0 bg-gray-50 h-auto md:h-screen"
    >
      <div className="w-full max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center px-4 sm:px-0"
        >
          <h2 className="text-blue-600 mb-4 text-3xl sm:text-4xl">Get In Touch</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-[16px] sm:text-[18px]">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-20 mb-16 sm:mb-20">
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow border border-blue-100"
            >
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                    <item.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-slate-900 mb-2 text-lg sm:text-xl">{item.label}</h3>
                  <p className="text-slate-600 group-hover:text-blue-600 text-sm sm:text-base transition-colors">
                    {item.value}
                  </p>
                </a>
              ) : (
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-slate-900 mb-2 text-lg sm:text-xl">{item.label}</h3>
                  <p className="text-slate-600 text-sm sm:text-base">{item.value}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-6 sm:mt-10"
        >
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-blue-200 text-sm sm:text-base">
            <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
            <span>Available for freelance opportunities</span>
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
}
