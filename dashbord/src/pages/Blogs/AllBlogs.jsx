import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrashAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { getBlogs, deleteBlog } from "../../store/reducer/blogSlice";
import { Link } from "react-router-dom";

/* --------------------------------------------
   BLOG CARD
-------------------------------------------- */
const BlogCard = ({ blog, onDelete }) => {
  const getPlaintextPreview = (html, maxLength = 120) => {
    const text = html.replace(/<[^>]*>?/gm, "");
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  };

  return (
    <div className="bg-white rounded-xl shadow-md border overflow-hidden flex flex-col hover:shadow-xl transition">
      <div className="h-48 bg-gray-100 overflow-hidden">
        <img
          src={blog.image || "https://placehold.co/400x250?text=No+Image"}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h5 className="text-lg font-bold text-[#183549] mb-2 line-clamp-1">
          {blog.title}
        </h5>

        <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-3">
          {getPlaintextPreview(blog.content)}
        </p>

        <div className="flex gap-3 pt-3 border-t">
          <Link
            to={`/blogs/edit/${blog._id}`}
            className="flex items-center px-3 py-1.5 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-[#1e3a8a] to-[#60a5fa]"
          >
            <FaEdit className="mr-1" /> Edit
          </Link>

          <button
            onClick={() => onDelete(blog)}
            className="flex items-center px-3 py-1.5 text-sm font-semibold text-white rounded-lg bg-red-600 hover:bg-red-700"
          >
            <FaTrashAlt className="mr-1" /> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------
   MAIN COMPONENT
-------------------------------------------- */
const AllBlogs = () => {
  const dispatch = useDispatch();
  const { blogs = [], loading } = useSelector((state) => state.blogs);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);

  useEffect(() => {
    dispatch(getBlogs());
  }, [dispatch]);

  const openDeleteModal = (blog) => {
    setSelectedBlog(blog);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    dispatch(deleteBlog(selectedBlog._id));
    setShowDeleteModal(false);
    setSelectedBlog(null);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen relative">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h6 className="text-2xl font-bold text-[#183549]">All Blogs</h6>

        <Link
          to="/blogs/create"
          className="flex items-center px-4 py-2 text-sm font-semibold rounded-lg text-white bg-gradient-to-r from-[#1e3a8a] to-[#60a5fa]"
        >
          <FaPlus className="mr-2" /> Add New Blog
        </Link>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="text-center py-20 font-semibold">Loading blogs...</div>
      )}

      {/* BLOG GRID */}
      {!loading && blogs.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogs.map((blog) => (
            <BlogCard
              key={blog._id}
              blog={blog}
              onDelete={openDeleteModal}
            />
          ))}
        </div>
      )}

      {/* EMPTY */}
      {!loading && blogs.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow">
          No blogs found.
        </div>
      )}

      {/* DELETE MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-md p-6 text-center">
            <h3 className="text-xl font-bold text-red-600 mb-2">
              Delete Blog?
            </h3>

            <p className="text-gray-600 mb-6">
              Are you sure you want to delete <br />
              <b>{selectedBlog?.title}</b> ?
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-lg border text-gray-700"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AllBlogs;
