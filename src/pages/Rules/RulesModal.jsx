import React from "react";
import { motion } from "framer-motion"; // Import Framer Motion for animations
import "./RulesModal.css";

// Rules data to be shared
export const rulesData = [
  "Answering each question will award you 10 points",
  "With every question answered, you earn coins.",
  "Coins can be redeemed against Power Ups in the Shop section",
  "Each question's hint will be provided after a specific time displayed in the timer",
  "No negative scoring for wrong answers. This means you can try any question for an unlimited number of times",
];

const RulesModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
<<<<<<< HEAD
    <div className="fixed inset-0 rules-backdrop flex justify-center items-center z-50">
      {/* Floating stars, shooting stars and soft galaxies */}
      <div className="rules-stars">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div className="rules-shooting-stars">
        <span></span>
        <span></span>
      </div>
      <div className="rules-galaxies"></div>
=======
    <div className="fixed inset-0 bg-gray-900 bg-opacity-80 flex justify-center items-center z-50">
>>>>>>> 181aad9b04506e9f86d39c14c1443a11e3346934
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
<<<<<<< HEAD
        className="rules-modal"
      >
        <h2 className="rules-title font-pixel text-2xl mb-4 glow">
          Game Rules
        </h2>
        <ul className="rules-list text-1xl space-y-4 font-vt323">
=======
        className="bg-gray-800 border-4 border-pink-500 p-8 rounded-lg shadow-lg max-w-xl text-center"
      >
        <h2 className="text-pink-500 font-pixel text-2xl mb-4 glow">
          Game Rules
        </h2>
        <ul className="text-blue-300 text-1xl space-y-4 font-vt323">
>>>>>>> 181aad9b04506e9f86d39c14c1443a11e3346934
          {rulesData.map((rule, index) => (
            <motion.li
              key={index}
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
<<<<<<< HEAD
              className="rules-item flex items-start space-x-2 text-start"
            >
              <span className="rules-index font-bold">{index + 1}.</span>
              <span className="rules-text">{rule}</span>
=======
              className="flex items-start space-x-2 text-start"
            >
              <span className="font-bold text-pink-500">{index + 1}.</span>
              <span>{rule}</span>
>>>>>>> 181aad9b04506e9f86d39c14c1443a11e3346934
            </motion.li>
          ))}
        </ul>
        <motion.button
          onClick={onClose}
<<<<<<< HEAD
          className="rules-close-btn mt-4 font-pixel px-4 py-2 rounded-lg glow"
=======
          className="mt-4 bg-pink-900 text-gray-900 font-pixel px-4 py-2 rounded-lg hover:bg-pink-600 glow"
>>>>>>> 181aad9b04506e9f86d39c14c1443a11e3346934
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          Close
        </motion.button>
      </motion.div>
    </div>
  );
};

export default RulesModal;
