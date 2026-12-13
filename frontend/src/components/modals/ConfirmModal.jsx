import { motion, AnimatePresence } from "framer-motion";

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 w-[90%] max-w-sm"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
          >
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">{title}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">{message}</p>

            <div className="flex justify-end gap-3">
            <button
                onClick={onClose}
                className="px-4 py-1.5 text-sm rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-black"
            >
                Cancel
            </button>
            <button
                onClick={onConfirm}
                className="px-4 py-1.5 text-sm rounded-full bg-red-500 text-white hover:bg-red-600"
            >
                Confirm
            </button>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ConfirmModal;
