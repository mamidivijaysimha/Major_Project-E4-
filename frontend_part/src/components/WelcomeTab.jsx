import { motion } from "framer-motion";
import { FaStethoscope, FaHeartbeat, FaBrain } from "react-icons/fa";
import doctorImage from "../assets/doctor.png"; // your PNG image

export default function WelcomeTab() {
  return (
    <section className="text-center py-16 px-6 bg-gradient-to-br from-cyan-50 via-blue-100 to-cyan-200 rounded-3xl shadow-lg overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-center gap-10">
        {/* Left Section (Text + Icons) */}
        <motion.div
          className="max-w-lg text-left space-y-4"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-bold text-cyan-800 flex items-center gap-2">
            <FaStethoscope /> Medical AI Assistant
          </h1>
          <p className="text-lg text-gray-700">
            Your smart healthcare companion for symptom checking, research,
            and medical insights.
          </p>
          <div className="flex gap-4 text-cyan-700 text-2xl">
            <FaHeartbeat className="animate-pulse" />
            <FaBrain className="animate-bounce" />
          </div>
          <a
            href="#chat"
            className="inline-block bg-cyan-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-cyan-700 transition-transform transform hover:scale-105"
          >
            Get Started
          </a>
        </motion.div>

        {/* Right Section (Doctor Image with motion) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <motion.img
            src={doctorImage}
            alt="Doctor"
            className="w-80 h-auto rounded-2xl shadow-xl"
            animate={{
              y: [0, -10, 0], // floating up and down
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
