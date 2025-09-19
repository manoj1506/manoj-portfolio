import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";

const sections = [
  { key: "about", label: "About" },
  { key: "skills", label: "Skills" },
  { key: "projects", label: "Projects" },
  { key: "ml", label: "Machine Learning" },
  { key: "contact", label: "Contact" },
];

export default function App() {
  const [active, setActive] = useState("home"); // 'home' means no nav pushed to center
  const radius = 170;

  // Precompute x,y positions relative to center
  const positions = useMemo(
    () =>
      sections.map((s, i) => {
        const angle = (i / sections.length) * Math.PI * 2 - Math.PI / 2; // start at top
        return { ...s, x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
      }),
    []
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 p-6 relative">
      {/* Circle container */}
      <div className="relative w-[560px] h-[560px] flex items-center justify-center">
        {/* Center Profile Card */}
        <motion.div
          className="absolute z-20 flex flex-col items-center justify-center p-4 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: active === "home" ? 1 : 0.88 }}
          transition={{ duration: 0.45 }}
          style={{ pointerEvents: "none" }} // allow clicks to pass to buttons that animate to center
        >
          <img
            src="Manoj Y12.png"
            alt="Manoj"
            className="w-32 h-32 rounded-full border-4 border-teal-400 mb-4 object-cover"
            onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/150")}
          />
          <h1 className="text-2xl font-bold text-white">Manoj Y</h1>
          <p className="text-teal-400 text-sm">Software Engineer | Android | Backend | ML</p>
        </motion.div>

        {/* Navigation buttons positioned at center and moved via framer x/y */}
        {positions.map((pos) => {
          const isActive = active === pos.key;
          return (
            <motion.button
              key={pos.key}
              // place button at center as baseline
              style={{
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: isActive ? 60 : 30,
              }}
              className={`absolute px-4 py-2 rounded-full shadow-lg select-none focus:outline-none ${
                isActive ? "bg-teal-400 text-black" : "bg-gray-700 text-white"
              }`}
              // set initial position to the ring coordinates; animate to center when active
              initial={{ x: pos.x, y: pos.y, scale: 1, opacity: 1 }}
              animate={{
                x: isActive ? 0 : pos.x,
                y: isActive ? 0 : pos.y,
                scale: isActive ? 1.06 : 1,
                opacity: active === "home" || isActive ? 1 : 0.75,
              }}
              whileHover={{ scale: isActive ? 1.12 : 1.08 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              onClick={() => setActive((s) => (s === pos.key ? "home" : pos.key))}
            >
              {pos.label}
            </motion.button>
          );
        })}
      </div>

      {/* Active Section Content below the circle */}
      <motion.div
        key={active}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-8 w-full max-w-xl text-center p-6 bg-gray-800 rounded-2xl shadow-xl z-10"
      >
        {active === "home" && (
          <p className="text-gray-200">
            Click a button around the avatar to view a section — About, Skills, Projects, Machine Learning or Contact.
          </p>
        )}

        {active === "about" && (
          <p>
            I’m a <span className="text-teal-400">Software Engineer</span> with nearly 2 years of experience building
            Android, backend, and ML-powered applications.
          </p>
        )}

        {active === "skills" && (
          <p>
            Kotlin, Java, Spring Boot, Jetpack, Hilt/Dagger, Docker, Kubernetes, CI/CD, TensorFlow Lite, RAG, and more.
          </p>
        )}

        {active === "projects" && (
          <p>
            Document storage & workflow apps, scanner features, CI/CD automation, and Spring Boot microservices.
          </p>
        )}

        {active === "ml" && (
          <p>
            Built & fine-tuned models, implemented RAG pipelines, and deployed optimized models to mobile using{" "}
            <span className="text-teal-400">TensorFlow Lite</span>.
          </p>
        )}

        {active === "contact" && (
          <div>
            <p>
              Email: <a className="text-teal-400" href="mailto:manoj.yv200@gmail.com">manoj.yv200@gmail.com</a>
            </p>
            <p>
              GitHub: <a className="text-teal-400" href="https://github.com/manoj1506/manoj1506" target="_blank" rel="noreferrer">github.com/manoj1506</a>
            </p>
            <p>
              LinkedIn: <a className="text-teal-400" href="https://www.linkedin.com/in/manoj-y-2773b4204/" target="_blank" rel="noreferrer">linkedin.com/in/manoj-y</a>
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
