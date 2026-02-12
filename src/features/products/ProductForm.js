import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addProduct, updateProduct } from "./productSlice";
import "./ProductForm.css";

const ProductForm = ({ editProduct, setEditProduct }) => {
    const dispatch = useDispatch();

    const [form, setForm] = useState({
        title: "",
        price: "",
    });

    useEffect(() => {
        if (editProduct) {
            setForm({
                title: editProduct.title,
                price: editProduct.price,
            });
        }
    }, [editProduct]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editProduct) {
            dispatch(
                updateProduct({
                    id: editProduct.id,
                    updatedData: form,
                })
            );
            setEditProduct(null);
        } else {
            dispatch(addProduct(form));
        }

        setForm({ title: "", price: "" });
    };

    return (
        <div className="form-container">
            <h3>{editProduct ? "Update Product" : "Add Product"}</h3>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Product Title"
                    value={form.title}
                    onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                    }
                    required
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={form.price}
                    onChange={(e) =>
                        setForm({ ...form, price: e.target.value })
                    }
                    required
                />

                <button type="submit">
                    {editProduct ? "Update" : "Add"}
                </button>
            </form>
        </div>
    );
};

export default ProductForm;
