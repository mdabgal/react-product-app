import { motion } from "framer-motion";
import { FaStar, FaUserCircle } from "react-icons/fa";

const reviews = [
  {
    name: "John Doe",
    comment: "Amazing product quality and fast delivery. Highly recommended!",
    rating: 5,
  },
  {
    name: "Sarah Khan",
    comment: "UI is clean and products are very easy to browse.",
    rating: 4,
  },
  {
    name: "Aminul Islam",
    comment: "Great experience. I love this shopping app!",
    rating: 5,
  },
];

const Reviews = () => {
  return (
    <section id="reviews" className="bg-gray-50 py-20 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-6">

      
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center text-4xl font-bold text-gray-800 dark:text-white"
        >
          Customer Reviews
        </motion.h2>

     
        <div className="grid gap-8 md:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="rounded-2xl border bg-white p-6 shadow-md transition dark:border-gray-700 dark:bg-gray-800"
            >
            
              <div className="mb-4 flex items-center gap-3">
                <FaUserCircle className="text-4xl text-purple-500" />

                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-white">
                    {review.name}
                  </h4>
                  <p className="text-xs text-gray-500">Verified Buyer</p>
                </div>
              </div>

             
              <div className="mb-3 flex gap-1 text-yellow-400">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <FaStar />
                  </motion.div>
                ))}
              </div>

              
              <p className="text-gray-600 dark:text-gray-300">
                "{review.comment}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;