import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaCalendarAlt,
  FaArrowLeft,
  FaClock,
  FaShareAlt,
} from "react-icons/fa";

import { useDispatch, useSelector } from "react-redux";
import { getSingleBlog } from "../redux/slices/blogSlice";

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { singleBlog: blog, loading } = useSelector(
    (state) => state.blogs
  );

  useEffect(() => {
    dispatch(getSingleBlog(id));
    window.scrollTo(0, 0);
  }, [dispatch, id]);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <div className="animate-spin h-10 w-10 rounded-full border-t-2 border-cyan-500"></div>
        <p className="mt-4 text-gray-400 font-bold uppercase tracking-widest text-xs">
          Loading Article...
        </p>
      </div>
    );
  }

  /* ================= NOT FOUND ================= */
  if (!blog) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-gray-50 p-8 rounded-[2.5rem] border border-gray-100">
          <h2 className="text-2xl font-black text-gray-900 mb-2">
            Blog Post Not Found
          </h2>
          <p className="text-gray-500 mb-6">
            The article you are looking for might have been moved.
          </p>
          <button
            onClick={() => navigate("/blogs")}
            className="px-8 py-3 bg-cyan-500 text-white font-black rounded-xl uppercase tracking-widest text-sm"
          >
            Return to Feed
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#1c1d1f]">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          <button
            onClick={() => navigate("/blogs")}
            className="flex items-center gap-2 text-xs md:text-sm font-bold text-gray-500 hover:text-cyan-500"
          >
            <FaArrowLeft /> Back to Blogs
          </button>
          <FaShareAlt className="text-gray-400 hover:text-cyan-500 cursor-pointer" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 text-cyan-600 mb-6">
            <span className="bg-cyan-50 text-[10px] md:text-xs font-black px-3 py-1 rounded-full uppercase">
              {blog.category || "Inspiration"}
            </span>
            <span className="text-gray-300">•</span>
            <div className="flex items-center gap-1.5 text-xs text-gray-400 font-bold">
              <FaClock /> 5 Min Read
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-black mb-8">
            {blog.title}
          </h1>

          <div className="rounded-[3rem] overflow-hidden shadow-2xl mb-10">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-[300px] md:h-[500px] object-cover"
            />
          </div>

          <div
            className="prose prose-lg max-w-none text-gray-700"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          <div className="flex items-center gap-3 mt-12 border-y py-6">
            <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center text-white font-bold">
              {blog.author?.charAt(0) || "M"}
            </div>
            <div>
              <p className="text-sm font-black">
                {blog.author || "Maxify Team"}
              </p>
              <p className="text-xs text-gray-400 font-bold">
                {formatDate(blog.createdAt)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
