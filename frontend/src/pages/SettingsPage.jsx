import { useThemeStore } from "../store/useThemeStore";
import { useAuthStore } from "../store/useAuthStore";
import { useState, useEffect } from "react";
import {
  Moon,
  Sun,
  Bell,
  BellOff,
  RefreshCw,
  WifiOff,
  Wifi,
  Activity,
  Share2,
  SlidersHorizontal
} from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

const SettingsPage = () => {
  const { theme, setTheme } = useThemeStore();
  const { authUser } = useAuthStore();
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    localStorage.getItem("notifications") === "true"
  );
  const [offlineModeEnabled, setOfflineModeEnabled] = useState(
    localStorage.getItem("offlineMode") === "true"
  );
  const [streamingQuality, setStreamingQuality] = useState(
    localStorage.getItem("streamingQuality") || "medium"
  );
  const [dataSharingEnabled, setDataSharingEnabled] = useState(
    localStorage.getItem("dataSharing") === "true"
  );

  useEffect(() => {
    localStorage.setItem("notifications", notificationsEnabled);
    localStorage.setItem("offlineMode", offlineModeEnabled);
    localStorage.setItem("streamingQuality", streamingQuality);
    localStorage.setItem("dataSharing", dataSharingEnabled);
  }, [notificationsEnabled, offlineModeEnabled, streamingQuality, dataSharingEnabled]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    toast.success(`Theme changed to ${newTheme === "light" ? "Light" : "Dark"}`);
  };

  const toggleNotifications = () => {
    setNotificationsEnabled(!notificationsEnabled);
    toast.success(notificationsEnabled ? "Notifications disabled" : "Notifications enabled");
  };

  const toggleOfflineMode = () => {
    setOfflineModeEnabled(!offlineModeEnabled);
    toast.success(offlineModeEnabled ? "Offline mode disabled" : "Offline mode enabled");
  };

  const changeStreamingQuality = () => {
    const qualities = ["low", "medium", "high"];
    const newQuality = qualities[(qualities.indexOf(streamingQuality) + 1) % qualities.length];
    setStreamingQuality(newQuality);
    toast.success(`Streaming quality: ${newQuality}`);
  };

  const toggleDataSharing = () => {
    setDataSharingEnabled(!dataSharingEnabled);
    toast.success(dataSharingEnabled ? "Data sharing disabled" : "Data sharing enabled");
  };

  const resetSettings = () => {
    setTheme("light");
    setNotificationsEnabled(true);
    setOfflineModeEnabled(false);
    setStreamingQuality("medium");
    setDataSharingEnabled(true);
    document.documentElement.setAttribute("data-theme", "light");
    toast.success("Settings reset");
  };

  return (
    <div className="min-h-screen py-12 flex flex-col items-center justify-start px-6 bg-base-100 pt-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <h2 className="text-4xl font-extrabold text-primary">Settings</h2>
        <p className="text-base-content/70 text-sm">Customize your user experience</p>
      </motion.div>

      <div className="w-full max-w-xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="p-6 bg-base-200 rounded-2xl shadow-xl flex items-center gap-4"
        >
          <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold shadow">
            {authUser?.email ? authUser.email.charAt(0).toUpperCase() : "U"}
          </div>
          <div>
            <h3 className="text-lg font-semibold">{authUser?.email || "User"}</h3>
            <p className="text-xs text-base-content/70">Connected</p>
          </div>
        </motion.div>

        {/* Theme */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex items-center justify-between p-4 bg-base-200 rounded-xl shadow-md"
        >
          <span className="font-medium flex items-center gap-2">
            <SlidersHorizontal size={18} /> Theme
          </span>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="btn btn-outline btn-sm px-4 py-1"
            onClick={toggleTheme}
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </motion.button>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex items-center justify-between p-4 bg-base-200 rounded-xl shadow-md"
        >
          <span className="font-medium flex items-center gap-2">
            <Bell size={18} /> Notifications
          </span>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="btn btn-outline btn-sm px-4 py-1"
            onClick={toggleNotifications}
          >
            {notificationsEnabled ? "Disable" : "Enable"}
          </motion.button>
        </motion.div>

        

        {/* Reset */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          whileTap={{ scale: 0.95 }}
          className="btn btn-primary w-full flex items-center justify-center gap-2"
          onClick={resetSettings}
        >
          <RefreshCw size={18} /> Reset Settings
        </motion.button>
      </div>
    </div>
  );
};

export default SettingsPage;
