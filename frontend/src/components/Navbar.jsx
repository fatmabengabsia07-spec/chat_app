import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import { LogOut, MessageCircleHeart, Settings, User, Bell } from "lucide-react";
import { motion } from "framer-motion";

const Navbar = () => {
  const { logout, authUser } = useAuthStore(); 
  const { hasNewMessage, notificationSender } = useChatStore();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-base-100/80 backdrop-blur-md border-b border-base-300 fixed w-full top-0 z-40 shadow-lg"
    >
      <div className="container mx-auto px-4 h-16">
        <div className="flex items-center justify-between h-full">
          {/* Logo & App Name */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-all">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="size-9 rounded-xl bg-primary/10 flex items-center justify-center shadow-inner"
            >
              <MessageCircleHeart className="w-5 h-5 text-primary" />
            </motion.div>
            <h1 className="text-xl font-extrabold text-primary">Tchat_ty</h1>
          </Link>

          {/* Right side nav */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Only show notification icon if the user is logged in */}
            {authUser && (
              <div className="relative">
                <Bell className="w-6 h-6 text-primary transition-all duration-300 hover:scale-110" />
                {hasNewMessage && (
                  <span className="absolute -top-2 -right-2 w-3 h-3 bg-red-500 rounded-full animate-ping" />
                )}

                {/* Notification message */}
                {hasNewMessage && notificationSender && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-500 p-3 rounded-lg shadow-xl absolute left-1/2 -translate-x-1/2 top-8 z-50 transform whitespace-nowrap"
                  >
                    <span className="font-bold">{notificationSender}</span> sent a message to you
                  </motion.p>
                )}
              </div>
            )}

            {/* Settings */}
            <Link
              to="/settings"
              className="btn btn-sm px-3 py-1 gap-2 text-sm font-medium hover:bg-primary/10 hover:text-primary transition-all"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </Link>

            {/* Profile and Logout buttons only shown when user is logged in */}
            {authUser && (
              <>
                <Link
                  to="/profile"
                  className="btn btn-sm px-3 py-1 gap-2 text-sm font-medium hover:bg-primary/10 hover:text-primary transition-all"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">Profile</span>
                </Link>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={logout}
                  className="btn btn-sm px-3 py-1 text-sm flex items-center gap-2 text-red-500 hover:bg-red-500/10 hover:text-red-500 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </motion.button>

                <span className="text-xs text-muted-foreground hidden sm:inline whitespace-nowrap">
                  Logged in as <span className="font-medium">{authUser.fullName}</span>
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
