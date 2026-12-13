import { useChatStore } from "../store/useChatStore";
import Sidebar from "../components/Sidebar";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";
import { motion } from "framer-motion";
import { MessageCircle, Smile, Users, Heart, Star, Camera } from "lucide-react";

const HomePage = () => {
  const { selectedUser } = useChatStore();

  return (
    <div className="h-screen bg-base-200 relative">
      <div className="flex items-center justify-center pt-16 px-4">
        <div className="bg-base-100 rounded-lg shadow-cl w-full max-w-screen-lg h-[calc(100vh-6rem)] relative z-10">
          <div className="flex h-full rounded-lg overflow-hidden">
            <Sidebar />
            {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
          </div>
        </div>
      </div>

      {/* Icônes animées en arrière-plan */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="fixed inset-0 flex items-center justify-center pointer-events-none z-0"
      >
        {/* Icône 1 - En haut à gauche */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 0.5 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="absolute top-[8%] left-[5%]"
        >
          <MessageCircle className="w-[5vw] h-[5vw] min-w-[24px] min-h-[24px] max-w-[32px] max-h-[32px] text-primary/30" />
        </motion.div>

        {/* Icône 2 - En haut à droite */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 0.5 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute top-[8%] right-[5%]"
        >
          <Smile className="w-[5vw] h-[5vw] min-w-[24px] min-h-[24px] max-w-[32px] max-h-[32px] text-secondary/30" />
        </motion.div>

        {/* Icône 3 - En bas à gauche */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 0.5 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-[8%] left-[5%]"
        >
          <Heart className="w-[5vw] h-[5vw] min-w-[24px] min-h-[24px] max-w-[32px] max-h-[32px] text-accent/30" />
        </motion.div>

        {/* Icône 4 - En bas à droite */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 0.5 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-[8%] right-[5%]"
        >
          <Star className="w-[5vw] h-[5vw] min-w-[24px] min-h-[24px] max-w-[32px] max-h-[32px] text-warning/30" />
        </motion.div>

        {/* Icône 5 - En haut au centre gauche */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 0.5 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute top-[6%] left-[30%]"
        >
          <Camera className="w-[5vw] h-[5vw] min-w-[24px] min-h-[24px] max-w-[32px] max-h-[32px] text-info/30" />
        </motion.div>

        {/* Icône 6 - En haut au centre droit */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 0.5 }}
          transition={{ delay: 3, duration: 1 }}
          className="absolute top-[6%] right-[30%]"
        >
          <Users className="w-[5vw] h-[5vw] min-w-[24px] min-h-[24px] max-w-[32px] max-h-[32px] text-success/30" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HomePage;
