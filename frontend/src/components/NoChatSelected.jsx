import {  MessageCircleHeart} from "lucide-react";
import { motion } from "framer-motion";

const NoChatSelected = () => {
  return (
    <div className="w-full flex flex-1 flex-col items-center justify-center p-10 lg:p-20 transition-all duration-300">
      <motion.div
        className="max-w-lg text-center space-y-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        {/* Animated Icon */}
        <motion.div
          className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mx-auto shadow-md"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <MessageCircleHeart className="w-9 h-9 text-primary" />
        </motion.div>

        {/* Title */}
        <h2 className="text-3xl font-extrabold tracking-tight text-primary">
          No Chat Selected
        </h2>

        {/* Message */}
        <p className="text-base text-muted-foreground">
          Choose a conversation from the left sidebar or start a new one.<br />
          Let’s get the conversation going!
        </p>

        {/* Optional CTA */}
        <div>
          <span className="text-sm text-muted-foreground">
            Tip: You can also search for contacts to start chatting.
          </span>
        </div>
      </motion.div>
    </div>
  );
};

export default NoChatSelected;
