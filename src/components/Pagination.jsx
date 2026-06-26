const Pagination = ({
  totalProducts,
  productsPerPage,
  setCurrentPage,
  currentPage,
}) => {
  const totalPages = Math.ceil(totalProducts / productsPerPage);

  if (totalPages <= 1) return null;

  const pages = [...Array(totalPages)].map((_, i) => i + 1);

  return (
    <div className="flex items-center justify-center mt-10 gap-2 flex-wrap">

      
      <button
        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-lg border text-sm disabled:opacity-40 hover:bg-gray-100"
      >
        ⬅ Prev
      </button>

     
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => setCurrentPage(page)}
          className={`px-4 py-2 rounded-lg border text-sm transition-all duration-200
            ${
              currentPage === page
                ? "bg-black text-white scale-110 shadow-md"
                : "hover:bg-gray-100"
            }`}
        >
          {page}
        </button>
      ))}

   
      <button
        onClick={() =>
          setCurrentPage((prev) => Math.min(prev + 1, totalPages))
        }
        disabled={currentPage === totalPages}
        className="px-4 py-2 rounded-lg border text-sm disabled:opacity-40 hover:bg-gray-100"
      >
        Next ➡
      </button>
    </div>
  );
};

export default Pagination;