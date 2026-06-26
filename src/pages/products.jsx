


import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import Pagination from "../components/Pagination";
import ErrorMessage from "../components/ErrorMessage";
import { getProducts } from "../services/api";
import toast from "react-hot-toast";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

 
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getProducts();
        setProducts(data);

        const uniqueCategories = [
          ...new Set(data.map((p) => p.category)),
        ];
        setCategories(uniqueCategories);

          toast.success("Products loaded successfully!");

      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  
  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });


  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;

  const currentProducts = filteredProducts.slice(
    indexOfFirst,
    indexOfLast
  );


  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedCategory]);


  useEffect(() => {
    const totalPages = Math.ceil(
      filteredProducts.length / productsPerPage
    );

    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [filteredProducts]);

 
  if (loading) {
    return (
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 p-10">
        {Array(8)
          .fill()
          .map((_, i) => (
            <div
              key={i}
              className="h-60 bg-gray-200 animate-pulse rounded-xl"
            ></div>
          ))}
      </div>
    );
  }


  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => window.location.reload()}
      />
    );
  }

 
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">

      <h1 className="mb-10 text-center text-5xl font-bold text-gray-800 dark:text-white tracking-tight">
  All Products
</h1>
    
      <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <SearchBar search={search} setSearch={setSearch} />

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </div>

     
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {currentProducts.length > 0 ? (
          currentProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onView={() => setSelectedProduct(product)}
            />
          ))
        ) : (
          <div className="col-span-full text-center">
            <h2 className="text-2xl text-gray-500">
              No Products Found
            </h2>
          </div>
        )}
      </div>

     
      <Pagination
        totalProducts={filteredProducts.length}
        productsPerPage={productsPerPage}
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
      />

     
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
};

export default Products;