// src/store/reducer/blogSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "./api"; // your axios instance

const API_URL = "/blogs";

// --------------------------------------------
// 1️⃣ CREATE BLOG (with Image Upload)
// --------------------------------------------
export const createBlog = createAsyncThunk(
  "blogs/createBlog",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await api.post(`${API_URL}/create`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data.blog;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error creating blog");
    }
  }
);

// --------------------------------------------
// 2️⃣ GET ALL BLOGS
// --------------------------------------------
export const getBlogs = createAsyncThunk(
  "blogs/getBlogs",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get(`${API_URL}/blogs`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error fetching blogs");
    }
  }
);

// --------------------------------------------
// 3️⃣ GET SINGLE BLOG
// --------------------------------------------
export const getSingleBlog = createAsyncThunk(
  "blogs/getSingleBlog",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.get(`${API_URL}/getsingleblog/${id}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error fetching blog");
    }
  }
);

// --------------------------------------------
// 4️⃣ UPDATE BLOG (Optional Image)
// --------------------------------------------
export const updateBlog = createAsyncThunk(
  "blogs/updateBlog",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const res = await api.put(`${API_URL}/update/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data.blog;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error updating blog");
    }
  }
);

// --------------------------------------------
// 5️⃣ DELETE BLOG
// --------------------------------------------
export const deleteBlog = createAsyncThunk(
  "blogs/deleteBlog",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`${API_URL}/delete/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error deleting blog");
    }
  }
);

// -----------------------------------------------------------
// SLICE
// -----------------------------------------------------------
const blogSlice = createSlice({
  name: "blogs",
  initialState: {
    blogs: [],
    blog: null,
    loading: false,
    error: null,
    success: false,
  },

  reducers: {
    clearBlogState: (state) => {
      state.blog = null;
      state.error = null;
      state.success = false;
    },
  },

  extraReducers: (builder) => {
    builder

      // ---------------------------
      // CREATE BLOG
      // ---------------------------
      .addCase(createBlog.pending, (state) => {
        state.loading = true;
        state.success = false;
      })
      .addCase(createBlog.fulfilled, (state, action) => {
        state.loading = false;
        state.blogs.unshift(action.payload);
        state.success = true;
      })
      .addCase(createBlog.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ---------------------------
      // GET BLOGS
      // ---------------------------
      .addCase(getBlogs.pending, (state) => {
        state.loading = true;
      })
      .addCase(getBlogs.fulfilled, (state, action) => {
        state.loading = false;
        state.blogs = action.payload;
      })
      .addCase(getBlogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ---------------------------
      // GET SINGLE BLOG
      // ---------------------------
      .addCase(getSingleBlog.fulfilled, (state, action) => {
        state.blog = action.payload;
      })

      // ---------------------------
      // UPDATE BLOG
      // ---------------------------
      .addCase(updateBlog.fulfilled, (state, action) => {
        state.blogs = state.blogs.map((blog) =>
          blog._id === action.payload._id ? action.payload : blog
        );
        state.blog = action.payload;
      })

      // ---------------------------
      // DELETE BLOG
      // ---------------------------
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.blogs = state.blogs.filter((b) => b._id !== action.payload);
      });
  },
});

export const { clearBlogState } = blogSlice.actions;
export default blogSlice.reducer;
