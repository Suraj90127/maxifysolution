import React, { useState } from "react";
import { FaPlus, FaSave, FaArrowLeft } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { createBlog } from "../../store/reducer/blogSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

/* ===================== TINYMCE ===================== */
import { Editor } from "@tinymce/tinymce-react";

const CreateBlog = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [featuredImage, setFeaturedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ===================== FEATURE IMAGE ===================== */
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFeaturedImage(file);
    setPreview(URL.createObjectURL(file));
  };

  /* ===================== SUBMIT ===================== */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }

    if (!content || content === "<p></p>") {
      toast.error("Blog content is required");
      return;
    }

    if (!featuredImage) {
      toast.error("Featured image is required");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content); // ✅ HTML AS-IS
    formData.append("image", featuredImage);

    setLoading(true);

    const res = await dispatch(createBlog(formData));
    setLoading(false);

    if (!res?.error) {
      toast.success("Blog created successfully");
      navigate("/blogs/all");
    } else {
      toast.error("Failed to create blog");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen relative">
      {/* ================= LOADING POPUP ================= */}
      {loading && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white px-8 py-6 rounded-xl shadow-lg flex flex-col items-center">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-3"></div>
            <p className="text-sm font-semibold text-gray-700">
              Creating blog, please wait...
            </p>
          </div>
        </div>
      )}

      {/* HEADER */}
      <h2 className="text-2xl font-bold text-[#183549] mb-6 flex items-center">
        <FaPlus className="mr-2 text-[#f61f07]" />
        Create New Blog
      </h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow border p-6 space-y-6 min-h-[80vh]"
      >
        {/* TITLE */}
        <div>
          <label className="block text-sm font-semibold mb-1">
            Blog Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border px-4 py-2 rounded-lg"
            placeholder="Enter blog title"
          />
        </div>

        {/* BLOG CONTENT */}
        <div>
          <label className="block text-sm font-semibold mb-1">
            Blog Content
          </label>

<Editor
  apiKey="qekx8swh7j2g85wz5tq7vmbe45dwipirn7au8nrbqrt940lp"
  value={content}
  onEditorChange={(newValue) => setContent(newValue)}
  init={{
    height: 520,
    menubar: true,
    branding: false,

    /* ✅ CODE VIEW PLUGIN */
    plugins: [
      "code",
      "advlist autolink lists link image charmap preview anchor",
      "searchreplace visualblocks fullscreen",
      "insertdatetime media table help wordcount",
    ],

    /* ✅ CODE BUTTON */
    toolbar:
      "undo redo | code | formatselect | bold italic underline | " +
      "alignleft aligncenter alignright alignjustify | " +
      "bullist numlist outdent indent | link image media | " +
      "removeformat | fullscreen | help",

    /* ================= 🔥 MOST IMPORTANT FIX ================= */
    entity_encoding: "raw",        // 👈 HTML escape band
    forced_root_block: "",         // 👈 <p> wrapping band
    valid_elements: "*[*]",        // 👈 sab HTML allowed
    extended_valid_elements:
      "img[src|alt|title|width|height|loading|style]",

    /* ✅ CODE VIEW SYNC FIX */
    cleanup_on_startup: false,
    verify_html: false,
    convert_urls: false,

    image_title: true,
    automatic_uploads: false,
    image_advtab: true,

    /* IMAGE URL SUPPORT */
    file_picker_types: "image",
    file_picker_callback: (callback) => {
      const url = prompt("Enter image URL");
      if (url) callback(url, { alt: "Blog Image" });
    },

    content_style: `
      body {
        font-family: Inter, Arial, sans-serif;
        font-size: 16px;
        line-height: 1.8;
      }
      img {
        max-width: 100%;
        height: auto;
        border-radius: 8px;
      }
    `,
  }}
/>
        </div>

        {/* FEATURED IMAGE */}
        <div>
          <label className="block text-sm font-semibold mb-1">
            Featured Image
          </label>

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="w-64 mb-3 rounded border"
            />
          )}

          <input type="file" accept="image/*" onChange={handleImageChange} />
        </div>

        {/* ACTIONS */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className={`px-6 py-2 rounded-lg flex items-center text-white
              ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600"}
            `}
          >
            <FaSave className="mr-2" />
            {loading ? "Creating..." : "Create Blog"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/blogs/all")}
            className="flex items-center text-gray-700"
          >
            <FaArrowLeft className="mr-1" />
            Back
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateBlog;
