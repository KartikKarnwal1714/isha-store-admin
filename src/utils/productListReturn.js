// In-memory, per-admin return state. No full catalog persistence to localStorage.
let cachedList = null;
const token = () => localStorage.getItem("adminToken");

export const getProductListReturn = (key) =>
  cachedList?.token === token() && cachedList.key === key ? cachedList : null;

export const saveProductListReturn = (key, products, search, scrollY) => {
  cachedList = { token: token(), key, products, search, scrollY };
};

export const updateReturnedProduct = (product) => {
  if (cachedList?.token === token() && product?._id) {
    cachedList.products = cachedList.products.map((item) =>
      String(item._id) === String(product._id) ? product : item
    );
  }
};
