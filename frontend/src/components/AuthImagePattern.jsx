import React from "react";
import { motion } from "framer-motion";
import {
  MessageSquare, Users, Bell, Heart, Star, Shield,
  Camera, Code, Cloud, Globe, Key, Lock, Music,
  Sun, Moon, Zap, Battery, Book, Coffee, Compass,
  Database, Feather, Flag, Gift, Home, Image,
  Layers, Map, Paperclip, Rocket, Settings, Tag,
  Umbrella, Video, Wifi
} from "lucide-react";
import { useThemeStore } from "../store/useThemeStore";

const AuthImagePattern = ({ title, subtitle }) => {
  const { theme } = useThemeStore();
  const isDark = theme === "dark";

  // Couleurs harmonisées avec l'interface de login
  const colors = {
    light: {
      bg: "bg-base-100", // Fond clair
      icon: "text-primary", // Icônes bleues
      iconBg: "bg-primary/10", // Fond icônes très léger
      text: "text-base-content", // Texte noir
      subtitle: "text-base-content/60", // Texte gris
      card: "bg-base-100/80 backdrop-blur-sm" // Carte légèrement floue
    },
    dark: {
      bg: "bg-base-100", // Fond sombre
      icon: "text-primary", // Icônes bleues (même qu'en light)
      iconBg: "bg-primary/20", // Fond icônes légèrement plus visible
      text: "text-base-content", // Texte blanc
      subtitle: "text-base-content/60", // Texte gris clair
      card: "bg-base-100/80 backdrop-blur-sm" // Carte légèrement floue
    }
  };

  const currentColors = colors[theme] || colors.light;

  const icons = [
    MessageSquare, Users, Bell, Heart, Star, Shield,
    Camera, Code, Cloud, Globe, Key, Lock, Music,
    Sun, Moon, Zap, Battery, Book, Coffee, Compass,
    Database, Feather, Flag, Gift, Home, Image,
    Layers, Map, Paperclip, Rocket, Settings, Tag,
    Umbrella, Video, Wifi
  ];

  const getRandomIcon = () => {
    const IconComponent = icons[Math.floor(Math.random() * icons.length)];
    return (
      <IconComponent 
        className={`w-5 h-5 ${currentColors.icon}`}
        strokeWidth={1.5}
      />
    );
  };

  return (
    <div className={`w-full h-full ${currentColors.bg} p-8 flex items-center justify-center`}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`max-w-md p-8 rounded-2xl shadow-xl ${currentColors.card} border ${
          isDark ? "border-base-content/10" : "border-base-content/10"
        }`}
      >
        {/* Grille d'icônes */}
        <div className="grid grid-cols-5 gap-3 mb-8">
          {[...Array(25)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                delay: i * 0.02,
                type: "spring",
                stiffness: 100,
                damping: 10
              }}
              whileHover={{ 
                scale: 1.1,
                rotate: Math.random() > 0.5 ? 5 : -5
              }}
              className={`p-3 rounded-lg ${currentColors.iconBg} flex items-center justify-center transition-all`}
            >
              {getRandomIcon()}
            </motion.div>
          ))}
        </div>

        {/* Contenu texte */}
        <div className="text-center space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className={`text-3xl font-bold ${currentColors.text}`}
          >
            {title}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className={`text-lg ${currentColors.subtitle}`}
          >
            {subtitle}
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthImagePattern;