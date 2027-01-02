import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../api";

// 1. One department, as the backend sends it
export interface Department {
  id: string;
  name: string;
  description: string;
}

// 2. The data the Add/Edit form sends
export interface DepartmentForm {
  name: string;
  description: string;
}

// 3. The shape of the data we keep in Redux
interface DepartmentState {
  items: Department[];
  loading: boolean;   // true while the list is loading
  saving: boolean;    // true while add / edit / delete is running
  error: string | null;      // error when loading the list
  saveError: string | null;  // error when add / edit / delete fails
}

const initialState: DepartmentState = {
  items: [],
  loading: false,
  saving: false,
  error: null,
  saveError: null,
};

// 4. The requests (thunks)
export const fetchDepartments = createAsyncThunk("departments/fetch", async () => {
  const data = await apiRequest("GET", "/api/admin/departments");
  return data as Department[];
});

export const addDepartment = createAsyncThunk(
  "departments/add",
  async (form: DepartmentForm, { dispatch }) => {
    await apiRequest("POST", "/api/admin/departments", form);
    await dispatch(fetchDepartments()); // reload the list
  }
);

export const updateDepartment = createAsyncThunk(
  "departments/update",
  async (data: { id: string; form: DepartmentForm }, { dispatch }) => {
    await apiRequest("PUT", "/api/admin/departments/" + data.id, data.form);
    await dispatch(fetchDepartments());
  }
);

export const deleteDepartment = createAsyncThunk(
  "departments/delete",
  async (id: string, { dispatch }) => {
    await apiRequest("DELETE", "/api/admin/departments/" + id);
    await dispatch(fetchDepartments());
  }
);

const departmentSlice = createSlice({
  name: "departments",
  initialState,
  reducers: {
    clearSaveError: (state) => {
      state.saveError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch list
      .addCase(fetchDepartments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDepartments.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchDepartments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Could not load departments";
      })

      // Add
      .addCase(addDepartment.pending, (state) => {
        state.saving = true;
        state.saveError = null;
      })
      .addCase(addDepartment.fulfilled, (state) => {
        state.saving = false;
      })
      .addCase(addDepartment.rejected, (state, action) => {
        state.saving = false;
        state.saveError = action.error.message ?? "Could not add the department";
      })

      // Update
      .addCase(updateDepartment.pending, (state) => {
        state.saving = true;
        state.saveError = null;
      })
      .addCase(updateDepartment.fulfilled, (state) => {
        state.saving = false;
      })
      .addCase(updateDepartment.rejected, (state, action) => {
        state.saving = false;
        state.saveError = action.error.message ?? "Could not update the department";
      })

      // Delete
      .addCase(deleteDepartment.pending, (state) => {
        state.saving = true;
        state.saveError = null;
      })
      .addCase(deleteDepartment.fulfilled, (state) => {
        state.saving = false;
      })
      .addCase(deleteDepartment.rejected, (state, action) => {
        state.saving = false;
        state.saveError = action.error.message ?? "Could not delete the department";
      });
  },
});

export const { clearSaveError } = departmentSlice.actions;
export default departmentSlice.reducer;