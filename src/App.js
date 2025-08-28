import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./pages/productList";
import ProductDetail from "./pages/productDetail";
import ProductForm from "./pages/productForm";

export default function App() {
  return (
    <div>
      <nav style={{ margin: 20 }}>
        <Link to="/products">Products</Link>
      </nav>
      <Routes>
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/create" element={<ProductForm />} />
        <Route path="/edit/:id" element={<ProductForm />} />
      </Routes>
    </div>
  );
}
