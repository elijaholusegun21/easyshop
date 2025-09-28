import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { RingLoader } from "react-spinners";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data: Product[] = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen ">
        <RingLoader color="#2563eb" size={80} />
        <p className="mt-6 text-lg font-medium text-gray-600">
          Loading awesome products for you...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen mt-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-500 to-blue-600 text-white py-20 px-8 md:px-16 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
          Discover the Best Deals
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Shop the latest fashion, electronics, and more. Hand-picked just for you.
        </p>
        <button className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-full shadow-lg hover:bg-gray-100 transition">
          Shop Now
        </button>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-8 md:px-16">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-10 text-center">
          Browse by Category
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {["Men's Clothing", "Women's Clothing", "Jewelry", "Electronics"].map(
            (category) => (
              <div
                key={category}
                className="bg-white rounded-2xl shadow-md p-6 flex items-center justify-center text-center font-semibold text-gray-700 hover:shadow-xl hover:scale-105 transition"
              >
                {category}
              </div>
            )
          )}
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 px-8 md:px-16">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-10 text-center">
          Our Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
