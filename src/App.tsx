import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

/* ================= CINEMATIC LOADING ================= */
function LoadingScreen() {
  const name = "Resalini Ilva";

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 1 }}
      style={{
        background:
          "radial-gradient(circle at center, #fef08a, #fde047, #facc15)",
      }}
    >
      {/* GLOW BACKGROUND */}
      <div className="absolute w-[500px] h-[500px] bg-yellow-300 blur-3xl opacity-40 rounded-full animate-pulse" />

      <div className="relative flex flex-col items-center gap-8">

        {/* NAMA CINEMATIC */}
        <div className="flex text-3xl md:text-5xl font-bold text-yellow-900 tracking-widest">
          {name.split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="drop-shadow-lg"
            >
              {char}
            </motion.span>
          ))}
        </div>

        {/* SUBTEXT */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-yellow-800 text-sm tracking-wider"
        >
          Portfolio Website
        </motion.p>

        {/* SPINNER */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full"
        />

        {/* DOT LOADING */}
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -8, 0], opacity: [0.3, 1, 0.3] }}
              transition={{
                repeat: Infinity,
                duration: 1,
                delay: i * 0.2,
              }}
              className="w-2 h-2 bg-yellow-700 rounded-full"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ================= APP ================= */
const App = () => {
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const timer: ReturnType<typeof setTimeout> = setTimeout(() => {
      setLoading(false);
    }, 3500); // sedikit lebih lama biar cinematic

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>

      {!loading && (
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Sonner />

            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>

          </TooltipProvider>
        </QueryClientProvider>
      )}
    </>
  );
};

export default App;