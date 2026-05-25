"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, Camera, FileText, Music, Quote, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function CurvedFanMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const menuItems: { icon: React.ReactNode; label: string }[] = [
    { icon: <Camera className="h-4 w-4" />, label: "Camera" },
    { icon: <FileText className="h-4 w-4" />, label: "Document" },
    { icon: <Music className="h-4 w-4" />, label: "Music" },
    { icon: <Quote className="h-4 w-4" />, label: "Quote" },
    {
      icon:
        theme === "dark" ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        ),
      label: "Moon",
    },
  ];

  return (
    <div className="fixed bottom-3 left-3">
      <div className="relative">
        <AnimatePresence>
          {isOpen && (
            <>
              {menuItems.map((item, index) => {
                const startAngle = -3 * (Math.PI / 180);
                const endAngle = 86 * (Math.PI / 180);
                const angle =
                  startAngle +
                  (endAngle - startAngle) * (index / (menuItems.length - 1));
                const x = 102 * Math.sin(angle);
                const y = -102 * Math.cos(angle);
                return (
                  <motion.div
                    key={index}
                    initial={{ scale: 0, opacity: 0, x: -60, y: 60 }}
                    animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 15,
                      delay: index * 0.02,
                    }}
                    style={{
                      position: "absolute",
                      top: `calc(40% + ${y}px)`,
                      left: `calc(5% + ${x}px)`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <Button
                      variant={theme === "dark" ? "outline" : "default"}
                      size="icon"
                      onClick={() => {
                        if (item?.label === "Moon") {
                          return setTheme(theme === "dark" ? "light" : "dark");
                        }
                      }}
                      className="rounded-full w-9 h-9 p-1"
                    >
                      {item.icon}
                    </Button>
                  </motion.div>
                );
              })}
            </>
          )}
        </AnimatePresence>
        <Button
          size="icon"
          className="rounded-full shadow-lg relative z-10 w-10 h-10"
          onClick={() => setIsOpen(!isOpen)}
        >
          <X className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
