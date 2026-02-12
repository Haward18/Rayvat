import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../services/api";

export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async () => {
        const res = await API.get("/products");
        console.log(res)
        return res.data.products;
    }
);

export const updateProduct = createAsyncThunk(
    "products/updateProduct",
    async ({ id, updatedData }) => {
        const res = await API.put(`/products/${id}`, updatedData);
        console.log(res);
        return res.data;
    }
);

export const addProduct = createAsyncThunk(
    "products/addProduct",
    async (data) => {
        const res = await API.post("/products/add", data);
        return res.data;
    }
);

export const deleteProduct = createAsyncThunk(
    "products/deleteProduct",
    async (id) => {
        await API.delete(`/products/${id}`);
        return id;
    }
);

const productSlice = createSlice({
    name: "products",
    initialState: {
        items: [],
        loading: false,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(addProduct.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.items = state.items.filter(
                    (item) => item.id !== action.payload
                );
            })

            .addCase(updateProduct.fulfilled, (state, action) => {
                const index = state.items.findIndex(
                    (item) => item.id === action.payload.id
                );
                if (index !== -1) {
                    state.items[index] = action.payload;
                }
            });
    },
});

export default productSlice.reducer;
