import { Routes, Route } from "react-router-dom";
import Login from "./features/auth/Login";
import ProductList from "./features/products/ProductList";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/products"
        element={
          <PrivateRoute>
            <ProductList />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
