import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import AuthImagePattern from "../components/AuthImagePattern";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Loader2, Lock, Mail, MessageCircleHeart } from "lucide-react";
import { motion } from "framer-motion";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login, isLoggingIn } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    login(formData);
  };

  return (
<div className="h-screen grid lg:grid-cols-2 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 relative">
  {/* Decorative Background Animation */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    <div className="absolute top-0 left-0 w-96 h-96 bg-primary opacity-20 rounded-full blur-3xl animate-pulse" />
    <div className="absolute bottom-10 right-0 w-80 h-80 bg-secondary opacity-20 rounded-full blur-2xl animate-spin-slow" />
  </div>

  {/* Left Side - Image/Pattern */}
  <motion.div
    initial={{ opacity: 0, x: -30, rotateY: -10 }}
    animate={{ opacity: 1, x: 0, rotateY: 0 }}
    transition={{ duration: 0.6 }}
    className="z-10 p-4 sm:p-12 flex justify-center items-center"
  >
    <div className="relative">
      <AuthImagePattern
        title={"Glad to see you again!"}
        subtitle={"Sign in to resume your chats and never miss a message."}
      />
      <motion.div
      className="absolute bottom-4 left-4 bg-white/20 text-gray-900 dark:text-white text-sm p-4 rounded-xl backdrop-blur-lg shadow-md"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
    >
  ✨ "Stay connected, stay inspired."
</motion.div>

    </div>
  </motion.div>

  {/* Right Side - Form */}
  <motion.div
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6 }}
    className="flex flex-col justify-center items-center z-10 p-6 sm:p-12"
  >
    

        <motion.div
          className="w-full max-w-md p-8 backdrop-blur-md bg-white/10 border border-white/30 rounded-2xl shadow-2xl space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Logo */}
          <div className="text-center mb-6">
            <motion.div
              className="flex flex-col items-center gap-2 group"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                <MessageCircleHeart className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold mt-2 text-gray-900 dark:text-white">
                Let’s Get Started
              </h1>
              <p className="text-gray-800 dark:text-white/60">
                Sign in and pick up where you left off
              </p>
            </motion.div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-gray-900 dark:text-white">
                  Email
                </span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-500 dark:text-white/50" />
                </div>
                <input
                  type="email"
                  className="input input-bordered w-full pl-10 bg-white/20 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/60 border-gray-300 dark:border-white/30 focus:ring-primary focus:border-primary"
                  placeholder="foulan@foulan.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-gray-900 dark:text-white">
                  Password
                </span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-500 dark:text-white/50" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  className="input input-bordered w-full pl-10 bg-white/20 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/60 border-gray-300 dark:border-white/30 focus:ring-primary focus:border-primary"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-500 dark:text-white/50" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-500 dark:text-white/50" />
                  )}
                </button>
              </div>
            </div>

            <motion.button
              type="submit"
              className="btn btn-primary w-full"
              disabled={isLoggingIn}
              whileTap={{ scale: 0.95 }}
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Loading...
                </>
              ) : (
                "Sign in"
              )}
            </motion.button>
          </form>

          <div className="text-center">
            <p className="text-gray-800 dark:text-white/60">
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="link text-primary font-medium">
                Create account
              </Link>
            </p>
          </div>
        </motion.div>
      </motion.div>

     
    </div>
  );
};

export default LoginPage;
