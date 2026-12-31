import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const AddProduct = lazy(() => import("./pages/AddProduct"));
const AddBrand = lazy(() => import("./pages/AddBrand"));
const Products = lazy(() => import("./pages/Products"));
const EditProduct = lazy(() => import("./pages/EditProduct"));
const Orders = lazy(() => import("./pages/Orders"));
const UploadProducts = lazy(() => import("./pages/UploadProducts"));
const AddCoupon = lazy(() => import("./pages/AddCoupon"));
const Customers = lazy(() => import("./pages/Customers"));
const CustomerDetails = lazy(() => import("./pages/CustomerDetails"));
const Subcategories = lazy(() => import("./pages/Subcategories"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div role="status" className="grid min-h-screen place-items-center text-sm text-gray-500">
            Loading…
          </div>
        }
      >
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
          <Route path="/add-product" element={<ProtectedRoute><AddProduct /></ProtectedRoute>} />
          <Route path="/upload-products" element={<ProtectedRoute><UploadProducts /></ProtectedRoute>} />
          <Route path="/add-brand" element={<ProtectedRoute><AddBrand /></ProtectedRoute>} />
          <Route path="/subcategories" element={<ProtectedRoute><Subcategories /></ProtectedRoute>} />
          <Route path="/edit/:id" element={<ProtectedRoute><EditProduct /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
          <Route path="/add-coupon" element={<ProtectedRoute><AddCoupon /></ProtectedRoute>} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/customers/:id" element={<CustomerDetails />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}