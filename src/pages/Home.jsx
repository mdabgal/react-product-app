import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";
import ProductModal from "../components/ProductModal";
import Reviews from "../components/Reviews";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      const data = await getProducts();
      setProducts(data.slice(0, 6));
    };

    loadProducts();
  }, []);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-10 text-center text-4xl font-bold">
          Featured Products
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
          <ProductCard
  key={product.id}
  product={product}
  onView={() => setSelectedProduct(product)}
/>
          ))}
        </div>



      </section>
      <ProductModal
  product={selectedProduct}
  onClose={() => setSelectedProduct(null)}
/>

<Reviews/>

  </>
  );
};

export default Home;