import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../api/axios";


const initialState = {
    userInfo: JSON.parse(localStorage.getItem("userInfo")) || null,
    loading: false,
    error: null
}

export const login = createAsyncThunk(
    "auth/login",
    async (user, thunkAPI) => {
        try {
            const { identifier, password } = user
            const response = await axios.post("/auth/login", { identifier, password }, {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true
            })
            localStorage.setItem("userInfo", JSON.stringify(response.data))
            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "Login failed");
        }
    }
)

export const logout = createAsyncThunk(
    "auth/logout",
    async (_, thunkAPI) => {
        try {
            await axios.post("/auth/logout", {}, {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true
            })
            localStorage.removeItem("userInfo")
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "Login failed");
        }
    }
)

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.loading = true;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.userInfo = action.payload;
                state.error=null
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message
            })
            .addCase(logout.pending, (state) => {
                state.loading = true;
            })
            .addCase(logout.fulfilled, (state, action) => {
                state.loading = false;
                state.userInfo = null;
            })
            .addCase(logout.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message
            })
    }
})

export default authSlice.reducer;