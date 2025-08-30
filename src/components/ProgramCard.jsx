import { motion } from "framer-motion";

export default function ProgramCard({ title, desc, img }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} className="bg-white shadow-md rounded-2xl overflow-hidden">
      <img src={img} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h4 className="font-bold text-lg mb-2">{title}</h4>
        <p className="text-gray-600">{desc}</p>
      </div>
    </motion.div>
  );
}
