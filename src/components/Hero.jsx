import { motion } from "framer-motion";
import { FiShoppingBag, FiArrowRight } from "react-icons/fi";

const Hero = () => {
  return (
    <section className="overflow-hidden bg-gradient-to-r from-purple-50 via-white to-purple-100 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-12 px-6 py-20 lg:flex-row">

       
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
         
          <motion.span
            className="inline-flex items-center gap-2 rounded-full bg-purple-100 dark:bg-gray-800 px-4 py-2 text-sm font-semibold text-purple-700 dark:text-purple-300"
            whileHover={{ scale: 1.05 }}
          >
            <FiShoppingBag />
            Best Quality Products
          </motion.span>

         
          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-gray-900 dark:text-white md:text-6xl">
            Discover Amazing
            <br />
            <span className="text-purple-600">
              Products For Every Need
            </span>
          </h1>

         
          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600 dark:text-gray-300">
            Browse products from Fake Store API. Search, filter and discover
            your favorite products with a fast and responsive shopping
            experience.
          </p>

          
          <div className="mt-8 flex flex-wrap gap-4">

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white shadow-lg"
            >
              Explore Products
              <FiArrowRight />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-xl border-2 border-purple-600 px-6 py-3 font-semibold text-purple-600 dark:text-purple-300 dark:border-purple-400 hover:bg-purple-600 hover:text-white transition"
            >
              View Categories
            </motion.button>

          </div>

        
          <div className="mt-12 grid grid-cols-3 gap-6">

            <motion.div
              whileHover={{ y: -8, scale: 1.05 }}
              className="rounded-xl bg-white dark:bg-gray-800 p-4 text-center shadow"
            >
              <h2 className="text-3xl font-bold text-purple-600">20+</h2>
              <p className="text-gray-500 dark:text-gray-300">Categories</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8, scale: 1.05 }}
              className="rounded-xl bg-white dark:bg-gray-800 p-4 text-center shadow"
            >
              <h2 className="text-3xl font-bold text-purple-600">100+</h2>
              <p className="text-gray-500 dark:text-gray-300">Products</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8, scale: 1.05 }}
              className="rounded-xl bg-white dark:bg-gray-800 p-4 text-center shadow"
            >
              <h2 className="text-3xl font-bold text-purple-600">100%</h2>
              <p className="text-gray-500 dark:text-gray-300">Responsive</p>
            </motion.div>

          </div>
        </motion.div>

       
        <motion.div
          className="flex flex-1 justify-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.img
            src="/hero.png"
            alt="Shopping Hero"
            className="w-full max-w-3xl drop-shadow-2xl"
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;