import {createAsyncThunk, createSlice} from "@reduxjs/toolkit"
import axiosInstance from "../../api/axiosInstance.js"
import getErrorMessage from "../../helpers/getErrorMessage.js"

export const fetchProducts = createAsyncThunk("/getProducts",async(_,{rejectWithValue})=>{
    try {
        const {data} = await axiosInstance.get("/product");
        return data;
    } catch (error) {
        return rejectWithValue(getErrorMessage(error))
    }
})

export const createProduct = createAsyncThunk("/createProduct",async (product,{rejectWithValue})=>{
    try {
        const {data} = await axiosInstance.post("/product",product);
        return data;
    } catch (error) {
        return rejectWithValue(getErrorMessage(error))
    }
})

export const deleteProduct = createAsyncThunk("/delteProducts",async(id,{rejectWithValue})=>{
    try {
        const {data} = await axiosInstance.delete(`/product/${id}`);
        return data;
    } catch (error) {
        return rejectWithValue(getErrorMessage(error))
    }
})


const productSlice = createSlice({
    name:"products",
    initialState:{products:[],loading:false,error:""},
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.pending,(state)=>{
            state.loading = true;
            state.error = "";
        })
        .addCase(fetchProducts.fulfilled,(state,action)=>{
            state.loading = false;
            state.error = "";
            state.products = action.payload.data;
        })
        .addCase(fetchProducts.rejected,(state)=>{
             state.loading = false;
            state.error = "";
            state.products = [];
        });

        builder.addCase(createProduct.pending,(state)=>{
            state.loading = false;
            state.error = "";
        })
        .addCase(createProduct.fulfilled,(state,action)=>{
            state.loading = false;
            state.error = "";
            state.products.push(action.payload.data);
        })
        .addCase(createProduct.rejected,(state)=>{
             state.loading = false;
            state.error = "";
            state.products = [];
        });

        builder.addCase(deleteProduct.pending,(state)=>{
            state.loading = false;
            state.error = "";
        })
        .addCase(deleteProduct.fulfilled,(state,action)=>{
            state.loading = false;
            state.error = "";
            state.products = state.products.filter(item => item._id !== action.payload.data._id);
        })
        .addCase(deleteProduct.rejected,(state)=>{
             state.loading = false;
            state.error = "";
            state.products = [];
        });
    }
})

export const {} = productSlice.actions;

export default productSlice.reducer;