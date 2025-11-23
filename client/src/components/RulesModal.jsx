import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const RulesModal = ({ isOpen, onClose }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-slate-800 p-6 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-slate-700 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-amber-500">Chaturaji Rules</h2>
                            <button onClick={onClose} className="text-slate-400 hover:text-white">✕</button>
                        </div>

                        <div className="space-y-4 text-slate-300">
                            <section>
                                <h3 className="text-lg font-bold text-white mb-2">Objective</h3>
                                <p>The goal is to capture opponents' pieces and accumulate points. The player with the highest score at the end wins.</p>
                            </section>

                            <section>
                                <h3 className="text-lg font-bold text-white mb-2">Pieces & Movement</h3>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong className="text-amber-400">King (Raja):</strong> Moves 1 step in any direction (like Chess).</li>
                                    <li><strong className="text-amber-400">Elephant (Hasti):</strong> Moves any number of steps orthogonally (like a Rook).</li>
                                    <li><strong className="text-amber-400">Horse (Ashwa):</strong> Moves in an 'L' shape (like a Knight).</li>
                                    <li><strong className="text-amber-400">Ship (Nauka):</strong> Jumps 2 squares diagonally. Can jump over pieces.</li>
                                    <li><strong className="text-amber-400">Pawn (Padati):</strong> Moves 1 step forward, captures diagonally forward.</li>
                                </ul>
                            </section>

                            <section>
                                <h3 className="text-lg font-bold text-white mb-2">Scoring</h3>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>King: 5 points</li>
                                    <li>Elephant: 4 points</li>
                                    <li>Horse: 3 points</li>
                                    <li>Ship: 2 points</li>
                                    <li>Pawn: 1 point</li>
                                </ul>
                            </section>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default RulesModal;
