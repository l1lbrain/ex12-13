import { BrowserRouter as Router, Routes, Route } from "react-router";
import Login from "./pages/Login";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* <Route path="/products" element={<Products />} />

        <Route path="/categories" element={<Categories />}/> */}

        {/* Route cần bảo mật  */}
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          }
        />
        <Route
          path="/categories"
          element={
            <ProtectedRoute>
              <Categories />
            </ProtectedRoute>
          }
        />

        {/* <Route path="*" element={<Navigate to="/products" replace />} /> */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
