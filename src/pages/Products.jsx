
import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import adminApi from "../api/client";
import Layout from "../components/Layout";
import { getProductListReturn, saveProductListReturn } from "../utils/productListReturn";
import { getColorStockInfo } from "../utils/stockStatus";

export default function Products() {
  const location = useLocation();
  const [returnState] = useState(() => getProductListReturn(location.key));
  const [products, setProducts] = useState(() => returnState?.products || []);
  const [search, setSearch] = useState(() => returnState?.search || "");

  useLayoutEffect(() => {
    if (!returnState) return;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, returnState.scrollY);
    const frame = requestAnimationFrame(() => window.scrollTo(0, returnState.scrollY));
    return () => {
      cancelAnimationFrame(frame);
      window.history.scrollRestoration = previous;
    };
  }, [returnState]);

  const fetchProducts = async () => {
    try {
      const res = await adminApi.get("/products?limit=5000&view=inventory");
      setProducts(res.data.products || []);
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  };

  useEffect(() => {
    if (!returnState) fetchProducts();
  }, [returnState]);

  const filteredProducts = products.filter((product) =>
    product.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            Products
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Enterprise Product Management
          </p>
        </div>

        <Link
          to="/add-product"
          className="w-full sm:w-auto bg-black text-white px-5 py-2.5 rounded-xl text-center text-sm font-semibold"
        >
          Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="bg-white p-3 rounded-xl shadow-sm mb-5">
        <input
          type="text"
          placeholder="Search by product name..."
          className="border border-gray-200 p-3 rounded-lg w-full text-sm outline-none focus:ring-2 focus:ring-gray-300"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3">

        {filteredProducts.map((product) => {
          let totalStock = 0;
          let totalVariants = 0;
          let lowColors = 0;
          let outColors = 0;

          product.colors?.forEach((color) => {
            totalVariants++;

            const info = getColorStockInfo(color);

            if (info.status === "low_stock") {
              lowColors++;
            }

            if (info.status === "out_of_stock") {
              outColors++;
            }

            color.sizes?.forEach((size) => {
              totalStock += Number(size.stock) || 0;
            });
          });

          const stockStatus =
            totalStock <= 0
              ? "OUT OF STOCK"
              : outColors > 0
              ? `${outColors} COLOUR OUT`
              : lowColors > 0
              ? `${lowColors} COLOUR LOW`
              : "IN STOCK";

          const stockStyle =
            totalStock <= 0
              ? "bg-red-100 text-red-600"
              : lowColors > 0 || outColors > 0
              ? "bg-amber-100 text-amber-700"
              : "bg-green-100 text-green-600";

          return (
            <div
              key={product._id}
              style={{ contentVisibility: "auto", containIntrinsicSize: "auto 410px" }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col min-w-0"
            >
              {/* Product Image */}
              <div className="w-full h-32 sm:h-36 lg:h-40 bg-gray-50 flex items-center justify-center">
                <img
                  src={
                    product.colors?.[0]?.images?.[0] ||
                    "https://via.placeholder.com/500x500?text=No+Image"
                  }
                  alt={product.name || "Product"}
                  className="w-full h-full object-contain"
                  loading="lazy" decoding="async"
                />
              </div>

              {/* Product Details */}
              <div className="p-2.5 sm:p-3 flex flex-col flex-1">

                {/* Category and Stock */}
                <div className="flex flex-wrap justify-between items-center gap-1 mb-2">
                  <span className="bg-gray-100 px-2 py-1 rounded-full text-[9px] font-semibold text-gray-600">
                    {product.category}
                  </span>

                  <span
                    className={`px-2 py-1 rounded-full text-[8px] font-bold ${stockStyle}`}
                  >
                    {stockStatus}
                  </span>
                </div>

                {/* Name */}
                <h2
                  className="text-xs sm:text-sm font-bold leading-tight line-clamp-2 min-h-[32px]"
                  title={product.name}
                >
                  {product.name}
                </h2>

                {/* Brand */}
                <p
                  className="text-gray-500 text-[10px] mt-1 truncate"
                  title={product.brand}
                >
                  {product.brand}
                </p>

                {/* Price */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <p className="text-sm sm:text-base font-bold">
                    ₹{product.price}
                  </p>

                  {Number(product.originalPrice) > 0 && (
                    <p className="line-through text-gray-400 text-[10px]">
                      ₹{product.originalPrice}
                    </p>
                  )}
                </div>

                {/* Colour Variants */}
                <div className="flex flex-wrap gap-1 mt-3">
                  {product.colors?.map((color, index) => {
                    const info = getColorStockInfo(color);

                    return (
                      <div
                        key={color._id || index}
                        className={`flex items-center gap-1 border rounded-full pl-1 pr-1.5 py-0.5 text-[9px] font-semibold ${info.badge}`}
                        title={`${color.colorName || "Colour"}: ${info.stock} in stock (${info.label})`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-gray-300 shrink-0"
                          style={{
                            background: color.colorCode || "#e5e7eb",
                          }}
                        />

                        <span className="truncate max-w-[55px]">
                          {color.colorName || "Colour"}
                        </span>

                        <span>
                          {info.status === "out_of_stock"
                            ? "Out"
                            : info.stock}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Stock and Variants */}
                <div className="grid grid-cols-2 gap-1.5 mt-3">
                  <div className="bg-gray-50 rounded-lg p-2">
                    <p className="text-[9px] text-gray-500">
                      Total Stock
                    </p>
                    <h3 className="text-sm font-bold mt-1">
                      {totalStock}
                    </h3>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-2">
                    <p className="text-[9px] text-gray-500">
                      Variants
                    </p>
                    <h3 className="text-sm font-bold mt-1">
                      {totalVariants}
                    </h3>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-1.5 mt-auto pt-3">
                  <Link
                    to={`/edit/${product._id}`}
                    state={{ fromProducts: true }}
                    onClick={() => saveProductListReturn(location.key, products, search, window.scrollY)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-bold text-center text-xs"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={async () => {
                      const confirmDelete = window.confirm(
                        "Delete this product?"
                      );

                      if (!confirmDelete) return;

                      try {
                        await adminApi.delete(
                          `/products/${product._id}`
                        );

                        await fetchProducts();
                      } catch (error) {
                        console.log("Error deleting product:", error);
                        window.alert(
                          "Could not delete the product. Please try again."
                        );
                      }
                    }}
                    className="bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold text-xs"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-500">
          {search
            ? "No products found matching your search."
            : "No products available."}
        </div>
      )}
    </Layout>
  );
}
