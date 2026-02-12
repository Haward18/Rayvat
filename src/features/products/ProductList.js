import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  deleteProduct,
} from "./productSlice";
import ProductForm from "./ProductForm";
import "./ProductList.css";

const ProductList = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector(
    (state) => state.products
  );

  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="container">
      <h2>Product List</h2>
      <h3>Total Records: {items.length}</h3>

      <ProductForm
        editProduct={editProduct}
        setEditProduct={setEditProduct}
      />

      {loading && <p>Loading...</p>}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {items.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.title}</td>
              <td>{product.price}</td>
              <td>
                <button
                  className="edit-btn"
                  onClick={() => setEditProduct(product)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    dispatch(deleteProduct(product.id))
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;
