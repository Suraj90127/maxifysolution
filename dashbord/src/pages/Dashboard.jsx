import React, { useEffect } from "react";
import {
  FaUsers,
  FaUserCheck,
  FaEnvelope,
  FaArrowRight,
  FaChartLine,
  FaLayerGroup,
} from "react-icons/fa";

import { useDispatch, useSelector } from "react-redux";
import { getAllUsers } from "../store/reducer/authReducer";

/* ======================= STAT CARD ======================= */
const StatCard = ({ title, count, icon: Icon, link }) => (
  <a href={link || "#"} className="block h-full group">
    <div className="
      bg-gradient-to-br from-[#1e293b] to-[#0f172a]
      text-white rounded-2xl p-6 shadow-lg
      hover:shadow-2xl transition-all
    ">
      <div className="flex justify-between">
        <div>
          <p className="text-sm opacity-80 uppercase">{title}</p>
          <h3 className="text-5xl font-extrabold mt-1">{count}</h3>
        </div>
        <div className="bg-gradient-to-br from-[#60a5fa]/30 to-[#1e3a8a]/20 p-4 rounded-xl">
          <Icon className="text-3xl text-[#60a5fa]" />
        </div>
      </div>

      <div className="mt-6 pt-3 border-t border-white/20 flex justify-between text-sm">
        <span>View Details</span>
        <FaArrowRight className="group-hover:translate-x-1 transition" />
      </div>
    </div>
  </a>
);

/* ======================= DASHBOARD ======================= */
const Dashboard = () => {
  const dispatch = useDispatch();
  const { users = [] } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  /* -------- USER STATS -------- */
  const totalUsers = users.length;

  const completed = users.filter((u) => u.profileCompleted).length;
  const notCompleted = totalUsers - completed;

  return (
    <div className="
      p-6 min-h-screen
      bg-gradient-to-br from-[#f8fafc] via-[#eef2ff] to-[#e0e7ff]
    ">
      {/* HEADER */}
      <h1 className="text-3xl font-extrabold flex items-center text-[#1e293b] mb-10">
        <FaChartLine className="mr-3 text-[#1e3a8a]" />
        Analytics Dashboard
      </h1>

      {/* USER OVERVIEW */}
      <section>
        <h2 className="
          text-xl font-bold mb-6 flex items-center
          border-l-4 pl-3 border-[#1e3a8a] text-[#1e293b]
        ">
          <FaLayerGroup className="mr-2 text-[#1e3a8a]" />
          User Status Overview
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <StatCard
            title="Total Users"
            count={totalUsers}
            icon={FaUsers}
            link="/users/active"
          />

          <StatCard
            title="Profile Completed"
            count={completed}
            icon={FaUserCheck}
          />

          <StatCard
            title="Profile Not Completed"
            count={notCompleted}
            icon={FaEnvelope}
          />
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
