import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { AuthResponse, AuthUser } from "../../types/auth";


const API_URL = import.meta.env.VITE_API_URL;

// 1. The shape of the data we keep in Redux
interface AuthState {
    user: AuthUser | null;
    token: string | null;
    refreshToken: string | null;
    loading: boolean;
    error: string | null;
}

// 2. The data the login and register forms will send
interface LoginData {
    email: string;
    password: string;
}

interface RegisterData {
    fullName: string;
    email: string;
    password: string;
    phone: string;
}

// 3. Helper: sends a POST request to the backend and returns the response
const postAuth = async (path: string, body: object): Promise<AuthResponse> => {
    let response: Response;

    try {
        response = await fetch(API_URL + path, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
    } catch (error) {
    throw new Error("Cannot reach the server. Please try again.", { cause: error });
  }

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        if (data?.message) throw new Error(data.message);
        if (data?.errors) throw new Error(Object.values<string[]>(data.errors)[0][0]);
        if (response.status === 429) throw new Error("Too many attempts. Please wait a minute.");
        throw new Error("Something went wrong. Please try again.");
    }

    return data;
};

// 4. Helper: puts the login response into the state and saves it in the browser
const saveLogin = (state: AuthState, data: AuthResponse) => {
    state.user = {
        userId: data.userId,
        fullName: data.fullName,
        email: data.email,
        role: data.role,
    };
    state.token = data.token;
    state.refreshToken = data.refreshToken;

    localStorage.setItem(
        "medislot_auth",
        JSON.stringify({
            user: state.user,
            token: state.token,
            refreshToken: state.refreshToken,
        })
    );
};

// 5. The requests (thunks)
export const login = createAsyncThunk("auth/login", async (data: LoginData) => {
    return await postAuth("/api/auth/login", data);
});

export const register = createAsyncThunk("auth/register", async (data: RegisterData) => {
    return await postAuth("/api/auth/register", data);
});

// 6. Start value: read the saved login from the browser, if there is one
const savedText = localStorage.getItem("medislot_auth");
const saved = savedText ? JSON.parse(savedText) : null;

const initialState: AuthState = {
    user: saved?.user ?? null,
    token: saved?.token ?? null,
    refreshToken: saved?.refreshToken ?? null,
    loading: false,
    error: null,
};


const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.refreshToken = null;
            state.error = null;
            localStorage.removeItem("medislot_auth");
        },
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        saveLogin(state, action.payload);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Login failed";
      })

      // Register
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        saveLogin(state, action.payload);
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Registration failed";
      });
    },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;