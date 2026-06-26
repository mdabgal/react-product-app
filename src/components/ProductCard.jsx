import { motion } from "framer-motion";

const ProductCard = ({ product, onView }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10, scale: 1.03 }}
      className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-md"
    >
    
      <div className="overflow-hidden bg-gray-50 dark:bg-gray-800 p-6">
        <motion.img
          src={product.image}
          alt={product.title}
          className="mx-auto h-56 object-contain"
          whileHover={{ scale: 1.1, rotate: 2 }}
          transition={{ duration: 0.4 }}
        />
      </div>

     
      <div className="space-y-3 p-5">

        <h2 className="line-clamp-2 text-lg font-bold text-gray-800 dark:text-white">
          {product.title}
        </h2>

        <p className="text-sm capitalize text-purple-600 dark:text-purple-400">
          {product.category}
        </p>

        <div className="flex items-center justify-between">

          <p className="text-2xl font-bold text-purple-700 dark:text-purple-400">
            ${product.price}
          </p>

       
          <div className="flex items-center gap-1 rounded-full bg-yellow-100 dark:bg-yellow-900 px-3 py-1">
            <span className="font-semibold text-gray-800 dark:text-white">
              {product.rating.rate}
            </span>
          </div>

        </div>

       
        <motion.button
          onClick={onView}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 w-full rounded-xl bg-purple-600 py-3 font-semibold text-white transition hover:bg-purple-700"
        >
          View Details
        </motion.button>

      </div>
    </motion.div>
  );
};

export default ProductCard;