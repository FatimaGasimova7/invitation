// src/components/OpeningScreen.jsx

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AMPage from "../assets/AMPage.png";

export default function OpeningScreen({ children }) {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!isOpened && (
          <motion.div
            onClick={() => setIsOpened(true)}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="fixed inset-0 z-50 cursor-pointer overflow-hidden"
          >
            {/* Background Image */}
            <img
              src={AMPage}
              alt="Wedding Intro"
              className="w-full h-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/10"></div>

            {/* Center Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              
              {/* Bottom Text */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 1.2 }}
                className="
                leading-28px
                  mt-32
                  text-white/80
                  text-sm
                  italic
                  tracking-wide
                  drop-shadow-md
                "
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Açmaq üçün toxunun
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Website Content */}
      <div>{children}</div>
    </>
  );
}