import { motion } from "framer-motion";

export default function PopupForm({ setShowPopup }) {
  return (
    <motion.div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <motion.div 
        className="bg-white rounded-2xl shadow-lg w-11/12 md:w-1/2 p-8 relative"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -50, opacity: 0 }}
      >
        <button 
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          onClick={() => setShowPopup(false)}
        >
          ✕
        </button>
        <h3 className="text-2xl font-bold mb-6">Start Free Trial</h3>
        <form className="space-y-4">
          <input type="text" placeholder="Name" className="w-full border rounded-lg px-4 py-2" />
          <input type="email" placeholder="Email" className="w-full border rounded-lg px-4 py-2" />
          <input type="tel" placeholder="Phone Number" className="w-full border rounded-lg px-4 py-2" />
          <input type="text" placeholder="Class" className="w-full border rounded-lg px-4 py-2" />
          <textarea placeholder="Message" className="w-full border rounded-lg px-4 py-2"></textarea>
          <button className="bg-purple-600 hover:bg-purple-700 text-white w-full py-3 rounded-lg">
            Submit
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}
