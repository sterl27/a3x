"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu } from "lucide-react";

export default function CommandPalette({ onSelect }: { onSelect: (m: string) => void }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("claude-3-5-sonnet-20241022");

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open]);

  const models = [
    { id: "claude-3-5-sonnet-20241022", name: "Claude 3.5 Sonnet" },
    { id: "gpt-4o", name: "GPT-4o" },
    { id: "gemini-1.5-pro-latest", name: "Gemini 1.5 Pro" },
    { id: "gpt-4-turbo", name: "GPT-4 Turbo" },
  ];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed top-4 right-4 z-40 px-4 py-2 bg-surface/80 backdrop-blur-lg border border-gray-700 rounded-lg text-gray-400 hover:text-primary transition text-sm"
      >
        ⌘K
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-black/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface/95 backdrop-blur-xl border border-gray-700 rounded-xl w-[480px] p-4 shadow-2xl"
            >
              <div className="flex items-center mb-4 text-primary">
                <Cpu className="mr-2" size={20} />
                <span className="font-semibold">Select Model</span>
              </div>
              <ul className="space-y-2">
                {models.map((m) => (
                  <li
                    key={m.id}
                    onClick={() => {
                      setSelected(m.id);
                      onSelect(m.id);
                      setOpen(false);
                    }}
                    className={`p-3 rounded-lg cursor-pointer transition ${
                      selected === m.id
                        ? "bg-primary/20 text-primary border border-primary/30"
                        : "text-gray-300 hover:bg-gray-800/50"
                    }`}
                  >
                    <div className="font-medium">{m.name}</div>
                    <div className="text-xs text-gray-500 mt-1">{m.id}</div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
