import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock generation call
const generateFinalTelegraph = async (score) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (score > 0) {
        resolve("YOU ARE LIKELY TO BE PAT GARRETT.\n\nYou carry the heavy weight of order and the deep silence of solitude.");
      } else {
        resolve("YOU ARE LIKELY TO BE BILLY THE KID.\n\nYour soul remains untamed, even as the sky falls down.");
      }
    }, 2000);
  });
};

export default function ConscienceSimulation({ onClose, onComplete }) {
  const [step, setStep] = useState(0);
  const [alignmentScore, setAlignmentScore] = useState(0); // >0 Garrett (Law), <0 Billy (Legend)
  const [telegraphText, setTelegraphText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleChoice = (points, nextStep) => {
    setAlignmentScore(prev => prev + points);
    setStep(nextStep);
  };

  const finishSimulation = async () => {
    setIsGenerating(true);
    const text = await generateFinalTelegraph(alignmentScore);
    setTelegraphText(text);
    setIsGenerating(false);
    setStep(6);
  };

  const FONT = "'Instrument Serif', Georgia, serif";

  return (
    <motion.div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FFFAEF]/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ fontFamily: FONT }}
    >
      <div className="w-full max-w-3xl h-[80vh] bg-[#FFFAEF] shadow-2xl relative overflow-hidden flex flex-col items-center justify-center p-8 border border-[#c4b484] rounded-xl">
        
        <button onClick={onClose} className="absolute top-4 right-6 text-2xl text-[#2e2820] hover:text-[#c4b484] z-50">✕</button>

        <AnimatePresence mode="wait">
          {/* STEP 0: Intro */}
          {step === 0 && (
            <motion.div key="step0" className="absolute inset-0" initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, filter: 'blur(10px)' }} transition={{ duration: 1 }}>
              <img src="/image_0.jpg" alt="Intro" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/60 pointer-events-none" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-12 z-10">
                <p className="text-white text-xl md:text-2xl leading-relaxed text-center mb-12 drop-shadow-lg tracking-wide" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
                  You have stumbled upon a fragment of a lost era. Inside this box lie the ghosts of Pat Garrett and Billy the Kid—two friends separated by a badge and a gun.
                  <br/><br/>
                  In 1973, their world was ending. Now, you must stand in their shoes. Behind each card is a choice that once defined a generation. Your decisions will collide with the cold archives of the Vietnam War, creating a unique reflection of your soul in the year 1973.
                  <br/><br/>
                  Make your choice.
                </p>
                <button onClick={() => setStep(1)} className="px-8 py-3 bg-transparent border border-white text-white hover:bg-white hover:text-black transition-all tracking-widest font-bold shadow-xl rounded-md uppercase">START NOW</button>
              </div>
            </motion.div>
          )}

          {/* STEP 1: Q1 */}
          {step === 1 && (
            <motion.div key="step1" className="absolute inset-0" initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, filter: 'blur(10px)' }} transition={{ duration: 1 }}>
              <img src="/image_2.jpg" alt="Badge and Bullet" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 flex flex-col justify-between py-12 px-16 pointer-events-none z-10">
                <div className="text-center pointer-events-auto mt-4">
                  <h2 className="text-4xl mb-4 tracking-[0.2em] uppercase font-bold text-[#FFFAEF] drop-shadow-md" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>Badge or Bullet?</h2>
                  <p className="text-[#FFFAEF]/90 tracking-widest uppercase text-sm drop-shadow-md">Make your choice</p>
                </div>
                <div className="flex w-full justify-between pointer-events-auto pb-8 items-end flex-1">
                  <button onClick={() => handleChoice(1, 2)} className="px-8 py-3 bg-[#FFFAEF]/90 backdrop-blur-md border border-[#2e2820] text-[#2e2820] hover:bg-[#2e2820] hover:text-[#FFFAEF] transition-all tracking-widest font-bold shadow-xl rounded-md uppercase">THE BADGE</button>
                  <button onClick={() => handleChoice(-1, 2)} className="px-8 py-3 bg-[#FFFAEF]/90 backdrop-blur-md border border-[#2e2820] text-[#2e2820] hover:bg-[#2e2820] hover:text-[#FFFAEF] transition-all tracking-widest font-bold shadow-xl rounded-md uppercase">THE BULLET</button>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Q2 Encounter */}
          {step === 2 && (
            <motion.div key="step2" className="absolute inset-0" initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, filter: 'blur(10px)' }} transition={{ duration: 1 }}>
              <img src="/image_6.jpg" alt="Encounter Question" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 flex flex-col justify-end py-12 px-16 pointer-events-none z-10 pb-16">
                <div className="text-center pointer-events-auto bg-black/60 p-6 rounded-xl backdrop-blur-sm border border-[#c4b484] shadow-2xl max-w-3xl mx-auto mb-8 w-full">
                  <p className="text-[#FFFAEF] text-xl md:text-2xl leading-relaxed tracking-wide mb-6">
                    Your old friend waits defenseless by the river. Bring him in, and the bounty is yours. Walk away, and your friendship remains.
                  </p>
                  <p className="text-[#c4b484] tracking-widest uppercase text-sm drop-shadow-md">Make your choice</p>
                </div>
                <div className="flex w-full justify-between pointer-events-auto items-end">
                  <button onClick={() => handleChoice(1, 3)} className="px-8 py-3 bg-[#FFFAEF]/90 backdrop-blur-md border border-[#2e2820] text-[#2e2820] hover:bg-[#2e2820] hover:text-[#FFFAEF] transition-all tracking-widest font-bold shadow-xl rounded-md uppercase">BRING HIM IN</button>
                  <button onClick={() => handleChoice(-1, 3)} className="px-8 py-3 bg-[#FFFAEF]/90 backdrop-blur-md border border-[#2e2820] text-[#2e2820] hover:bg-[#2e2820] hover:text-[#FFFAEF] transition-all tracking-widest font-bold shadow-xl rounded-md uppercase">WALK AWAY</button>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Q3 Telegraph */}
          {step === 3 && (
            <motion.div key="step3" className="absolute inset-0" initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, filter: 'blur(10px)' }} transition={{ duration: 1 }}>
              <img src="/image_7.jpg" alt="Telegraph Question" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 flex flex-col justify-end py-12 px-16 pointer-events-none z-10 pb-16">
                <div className="text-center pointer-events-auto bg-black/60 p-6 rounded-xl backdrop-blur-sm border border-[#c4b484] shadow-2xl max-w-3xl mx-auto mb-8 w-full">
                  <p className="text-[#FFFAEF] text-xl md:text-2xl leading-relaxed tracking-wide mb-6">
                    The telegraph clicks on your desk. An order has arrived to reveal your friend's hiding place to save the town. Do you press the seal onto the paper, or do you burn the message in the lamp's flame?
                  </p>
                  <p className="text-[#c4b484] tracking-widest uppercase text-sm drop-shadow-md">Make your choice</p>
                </div>
                <div className="flex w-full justify-between pointer-events-auto items-end">
                  <button onClick={() => handleChoice(1, 4)} className="px-8 py-3 bg-[#FFFAEF]/90 backdrop-blur-md border border-[#2e2820] text-[#2e2820] hover:bg-[#2e2820] hover:text-[#FFFAEF] transition-all tracking-widest font-bold shadow-xl rounded-md uppercase">PRESS THE SEAL</button>
                  <button onClick={() => handleChoice(-1, 4)} className="px-8 py-3 bg-[#FFFAEF]/90 backdrop-blur-md border border-[#2e2820] text-[#2e2820] hover:bg-[#2e2820] hover:text-[#FFFAEF] transition-all tracking-widest font-bold shadow-xl rounded-md uppercase">BURN THE MESSAGE</button>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Q4 Campfire */}
          {step === 4 && (
            <motion.div key="step4" className="absolute inset-0" initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, filter: 'blur(10px)' }} transition={{ duration: 1 }}>
              <img src="/image_8.jpg" alt="Campfire Question" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 flex flex-col justify-end py-12 px-16 pointer-events-none z-10 pb-16">
                <div className="text-center pointer-events-auto bg-black/60 p-6 rounded-xl backdrop-blur-sm border border-[#c4b484] shadow-2xl max-w-3xl mx-auto mb-8 w-full">
                  <p className="text-[#FFFAEF] text-xl md:text-2xl leading-relaxed tracking-wide mb-6">
                    You are alone under the stars. Your conscience whispers: Has the side you chose made you who you are, or have you become a mere shadow just to survive?
                  </p>
                  <p className="text-[#c4b484] tracking-widest uppercase text-sm drop-shadow-md">Make your choice</p>
                </div>
                <div className="flex w-full justify-between pointer-events-auto items-end">
                  <button onClick={() => handleChoice(1, 5)} className="px-6 py-3 bg-[#FFFAEF]/90 backdrop-blur-md border border-[#2e2820] text-[#2e2820] hover:bg-[#2e2820] hover:text-[#FFFAEF] transition-all tracking-widest font-bold shadow-xl rounded-md uppercase">I DID WHAT WAS NECESSARY</button>
                  <button onClick={() => handleChoice(-1, 5)} className="px-6 py-3 bg-[#FFFAEF]/90 backdrop-blur-md border border-[#2e2820] text-[#2e2820] hover:bg-[#2e2820] hover:text-[#FFFAEF] transition-all tracking-widest font-bold shadow-xl rounded-md uppercase">I AM STILL MYSELF</button>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 5: Q5 Final Journey */}
          {step === 5 && (
            <motion.div key="step5" className="absolute inset-0" initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, filter: 'blur(10px)' }} transition={{ duration: 1 }}>
              <img src="/image_9.jpg" alt="Final Journey Question" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 flex flex-col justify-end py-12 px-16 pointer-events-none z-10 pb-16">
                <div className="text-center pointer-events-auto bg-black/60 p-6 rounded-xl backdrop-blur-sm border border-[#c4b484] shadow-2xl max-w-3xl mx-auto mb-8 w-full">
                  <p className="text-[#FFFAEF] text-xl md:text-2xl leading-relaxed tracking-wide mb-6">
                    The journey ends; the door is knocking. Do you enter as a weary victor with a heavy badge, or as a free fugitive with an empty gun?
                  </p>
                  <p className="text-[#c4b484] tracking-widest uppercase text-sm drop-shadow-md">Make your final choice</p>
                </div>
                <div className="flex w-full justify-between pointer-events-auto items-end">
                  <button onClick={() => { setAlignmentScore(prev => prev + 1); finishSimulation(); }} className="px-8 py-3 bg-[#FFFAEF]/90 backdrop-blur-md border border-[#2e2820] text-[#2e2820] hover:bg-[#2e2820] hover:text-[#FFFAEF] transition-all tracking-widest font-bold shadow-xl rounded-md uppercase">THE WEARY VICTOR</button>
                  <button onClick={() => { setAlignmentScore(prev => prev - 1); finishSimulation(); }} className="px-8 py-3 bg-[#FFFAEF]/90 backdrop-blur-md border border-[#2e2820] text-[#2e2820] hover:bg-[#2e2820] hover:text-[#FFFAEF] transition-all tracking-widest font-bold shadow-xl rounded-md uppercase">THE FREE FUGITIVE</button>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 6: Final Output / Processing */}
          {step === 6 && (
            <motion.div key="step6" className="absolute inset-0 flex flex-col items-center justify-center" initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 1 }}>
              {isGenerating ? (
                <div className="flex items-center justify-center h-48 relative z-10">
                  <p className="text-2xl tracking-widest animate-pulse text-[#2e2820]">PROCESSING...</p>
                </div>
              ) : (
                <>
                  <img 
                    src={alignmentScore > 0 ? "/image_10_garrett.jpg" : "/image_11_billy.jpg"} 
                    alt="Final Outcome" 
                    className="absolute inset-0 w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-black/40 pointer-events-none" />
                  
                  <div className="relative z-10 text-center whitespace-pre-wrap text-[#FFFAEF] text-3xl md:text-4xl leading-relaxed font-bold tracking-wide max-w-4xl px-8" style={{ textShadow: '0 4px 12px rgba(0,0,0,0.9)' }}>
                    {telegraphText}
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
