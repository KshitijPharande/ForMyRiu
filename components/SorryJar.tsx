"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ref, onValue, set, push } from "firebase/database";
import { database } from "@/lib/firebase";

export default function SorryJar() {
  const [balance, setBalance] = useState<number | null>(null); // null until loaded from localStorage
  const [history, setHistory] = useState<{ id: number; amount: number; message: string; date: string }[]>([]);

  // Load from Firebase Realtime Database
  useEffect(() => {
    const balanceRef = ref(database, 'sorryJar/balance');
    const historyRef = ref(database, 'sorryJar/history');

    const unsubBalance = onValue(balanceRef, (snapshot) => {
      setBalance(snapshot.val() || 0);
    });

    const unsubHistory = onValue(historyRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        // Convert Firebase object to array and sort by newest first
        const historyArray = Object.keys(data).map(key => ({
          id: key, // Firebase unique key
          ...data[key]
        }));
        historyArray.sort((a: any, b: any) => b.timestamp - a.timestamp);
        setHistory(historyArray);
      } else {
        setHistory([]);
      }
    });

    // Cleanup listeners on unmount
    return () => {
      unsubBalance();
      unsubHistory();
    };
  }, []);

  const addMistake = () => {
    if (balance === null) return;
    const newBalance = balance + 500;
    
    // Write new balance
    set(ref(database, 'sorryJar/balance'), newBalance);
    
    // Push new history item
    const newHistoryRef = push(ref(database, 'sorryJar/history'));
    set(newHistoryRef, {
      amount: 500,
      message: "Xitij messed up 😔",
      date: new Date().toLocaleDateString(),
      timestamp: Date.now()
    });
  };

  const payForDate = () => {
    if (balance === null || balance < 500) return;
    const newBalance = balance - 500;
    
    // Write new balance
    set(ref(database, 'sorryJar/balance'), newBalance);
    
    // Push new history item
    const newHistoryRef = push(ref(database, 'sorryJar/history'));
    set(newHistoryRef, {
      amount: -500,
      message: "Paid for a date! 🍿",
      date: new Date().toLocaleDateString(),
      timestamp: Date.now()
    });
  };

  // Prevent hydration errors by not rendering until balance is loaded
  if (balance === null) return null;

  // Calculate how full the jar should look (max fill at 5000 rs just for visuals)
  const fillPercentage = Math.min((balance / 5000) * 100, 100);

  return (
    <section className="min-h-screen py-24 px-4 flex flex-col items-center justify-center relative bg-blush">
      <div className="max-w-2xl w-full flex flex-col items-center gap-12">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-dancing text-[#D9A3A7] mb-4">
            The Sorry Jar
          </h1>
          <p className="font-montserrat text-charcoal/70 uppercase tracking-widest text-sm">
            Actions speak louder than words
          </p>
        </div>

        {/* The Jar Visual */}
        <div className="relative w-64 h-80">
          {/* Jar Lid */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-48 h-10 bg-white/40 border-2 border-[#E8B4B8]/40 rounded-t-xl z-20 backdrop-blur-md" />
          
          {/* Jar Body */}
          <div className="absolute inset-0 bg-white/20 border-4 border-white/50 rounded-b-[40px] rounded-t-xl overflow-hidden backdrop-blur-sm shadow-[0_20px_50px_rgba(0,0,0,0.05)] z-10 flex flex-col justify-end">
            
            {/* The liquid / fill inside the jar */}
            <motion.div 
              className="w-full bg-gradient-to-t from-[#D9A3A7] to-[#E8B4B8] opacity-80"
              initial={{ height: 0 }}
              animate={{ height: `${fillPercentage}%` }}
              transition={{ type: "spring", bounce: 0.4, duration: 1.5 }}
            />

            {/* Shine effect on jar */}
            <div className="absolute top-4 left-4 w-4 h-[80%] bg-white/30 rounded-full blur-[2px] transform -rotate-2" />
          </div>

          {/* Floating Balance */}
          <div className="absolute inset-0 flex items-center justify-center z-30 drop-shadow-md">
            <h2 className="text-5xl font-bold font-montserrat text-white">
              ₹{balance}
            </h2>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={addMistake}
            className="px-8 py-4 bg-white text-[#D9A3A7] border-2 border-[#D9A3A7] rounded-2xl font-montserrat font-bold shadow-lg hover:bg-[#FDF6F6] transition-colors flex flex-col items-center gap-1"
          >
            <span>+ ₹500</span>
            <span className="text-xs font-normal opacity-70 uppercase tracking-wider">I messed up</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={payForDate}
            disabled={balance < 500}
            className="px-8 py-4 bg-[#D9A3A7] text-white rounded-2xl font-montserrat font-bold shadow-lg hover:bg-[#c68e92] transition-colors disabled:opacity-50 disabled:hover:bg-[#D9A3A7] flex flex-col items-center gap-1"
          >
            <span>- ₹500</span>
            <span className="text-xs font-normal opacity-90 uppercase tracking-wider">Date night</span>
          </motion.button>
        </div>

        {/* History Log */}
        {history.length > 0 && (
          <div className="w-full max-w-md mt-12 bg-white/60 backdrop-blur-md rounded-3xl p-6 border border-white shadow-xl">
            <h3 className="font-dancing text-2xl text-charcoal mb-4 text-center border-b border-[#E8B4B8]/30 pb-4">
              Transaction History
            </h3>
            <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence>
                {history.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex justify-between items-center py-2"
                  >
                    <div>
                      <p className="font-montserrat text-sm text-charcoal font-medium">{item.message}</p>
                      <p className="text-xs text-charcoal/50 font-montserrat">{item.date}</p>
                    </div>
                    <p className={`font-bold font-montserrat ${item.amount > 0 ? 'text-red-400' : 'text-green-500'}`}>
                      {item.amount > 0 ? '+' : ''}₹{Math.abs(item.amount)}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
