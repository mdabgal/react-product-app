const ProductModal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-2xl bg-white dark:bg-gray-900 text-gray-800 dark:text-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid gap-8 md:grid-cols-2">

          
          <div className="flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 p-6">
            <img
              src={product.image}
              alt={product.title}
              className="h-80 object-contain"
            />
          </div>

         
          <div>

            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              {product.title}
            </h2>

            <p className="mt-4 text-gray-600 dark:text-gray-300">
              {product.description}
            </p>

            <p className="mt-6 text-lg text-gray-800 dark:text-gray-200">
              <span className="font-semibold">Category:</span>{" "}
              <span className="capitalize text-purple-600 dark:text-purple-400">
                {product.category}
              </span>
            </p>

            <p className="mt-2 text-3xl font-bold text-purple-600 dark:text-purple-400">
              ${product.price}
            </p>

            <p className="mt-3 text-gray-700 dark:text-gray-300">
              ⭐ {product.rating.rate} ({product.rating.count} Reviews)
            </p>

           
            <button
              onClick={onClose}
              className="mt-8 rounded-lg bg-purple-600 px-6 py-3 text-white hover:bg-purple-700 transition"
            >
              Close
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;