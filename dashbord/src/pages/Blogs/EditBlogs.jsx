import React, { useEffect, useState } from "react";
import { FaEdit, FaSave, FaArrowLeft, FaImage } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { getSingleBlog, updateBlog } from "../../store/reducer/blogSlice";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

/* ===================== TINYMCE ===================== */
import { Editor } from "@tinymce/tinymce-react";

const EditBlog = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { blog, loading } = useSelector((state) => state.blogs);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [imageFile, setImageFile] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");

  /* ---------------- LOAD BLOG ---------------- */
  useEffect(() => {
    dispatch(getSingleBlog(id));
  }, [dispatch, id]);

  /* ---------------- SET DATA ---------------- */
  useEffect(() => {
    if (blog) {
      setTitle(blog.title || "");
      setContent(blog.content || ""); // ✅ HTML 그대로
      setImagePreviewUrl(blog.image || "");
    }
  }, [blog]);

  /* ---------------- IMAGE CHANGE ---------------- */
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }

    if (!content || content === "<p></p>") {
      toast.error("Blog content is required");
      return;
    }

    const fd = new FormData();
    fd.append("title", title);
    fd.append("content", content); // ✅ HTML as-is

    if (imageFile) {
      fd.append("image", imageFile);
    }

    dispatch(updateBlog({ id, formData: fd })).then((res) => {
      if (!res?.error) {
        toast.success("Blog updated successfully!");
        setTimeout(() => navigate("/blogs/all"), 800);
      } else {
        toast.error("Failed to update blog");
      }
    });
  };

  if (loading || !blog) {
    return (
      <div className="p-10 text-center text-lg font-semibold text-[#183549]">
        Loading blog...
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <div className="flex items-center mb-6">
        <h2 className="text-2xl font-bold text-[#183549] flex items-center">
          <FaEdit className="mr-2 text-[#f61f07]" />
          Edit Blog
        </h2>
      </div>

      {/* FORM CARD */}
      <div className="bg-white rounded-xl shadow-lg border p-6">

        <h4 className="text-lg font-semibold mb-4 text-gray-700">
          Editing: <span className="text-[#183549]">{blog.title}</span>
        </h4>

        <form
          onSubmit={handleSubmit}
          encType="multipart/form-data"
          className="space-y-6"
        >

          {/* TITLE */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Blog Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#183549] outline-none"
              required
            />
          </div>

          {/* CONTENT - TINYMCE */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Blog Content
            </label>

            <Editor
              apiKey="qekx8swh7j2g85wz5tq7vmbe45dwipirn7au8nrbqrt940lp"
              value={content}
              onEditorChange={(val) => setContent(val)}
              init={{
                height: 520,
                menubar: true,
                branding: false,

                plugins: [
                  "code",
                  "advlist autolink lists link image charmap preview anchor",
                  "searchreplace visualblocks fullscreen",
                  "insertdatetime media table help wordcount",
                ],

                toolbar:
                  "undo redo | code | formatselect | bold italic underline | " +
                  "alignleft aligncenter alignright alignjustify | " +
                  "bullist numlist outdent indent | link image media | " +
                  "removeformat | fullscreen | help",

                /* 🔥 CODE ↔ VISUAL TOGGLE FIX */
                entity_encoding: "raw",
                forced_root_block: "",
                valid_elements: "*[*]",
                extended_valid_elements:
                  "img[src|alt|title|width|height|loading|style]",
                verify_html: false,
                cleanup_on_startup: false,
                convert_urls: false,

                image_title: true,
                automatic_uploads: false,
                image_advtab: true,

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

          {/* IMAGE */}
          <div>
            <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
              <FaImage className="mr-2" /> Featured Image
            </label>

            {imagePreviewUrl && (
              <img
                src={imagePreviewUrl}
                alt="Preview"
                className="mb-3 w-full max-w-sm rounded-lg border shadow"
              />
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-600"
            />
          </div>

          {/* ACTIONS */}
          <div className="flex flex-wrap gap-4">

            <button
              type="submit"
              className="
                inline-flex items-center px-6 py-2 text-sm font-semibold text-white rounded-lg
                bg-gradient-to-r from-[#1e3a8a] to-[#60a5fa]
                hover:opacity-90 transition
              "
            >
              <FaSave className="mr-2" /> Update Blog
            </button>

            <button
              type="button"
              onClick={() => navigate("/blogs/all")}
              className="inline-flex items-center text-sm font-semibold text-[#183549] hover:underline"
            >
              <FaArrowLeft className="mr-1" /> Back to All Blogs
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default EditBlog;
