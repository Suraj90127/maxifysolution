import React, { useEffect, useState } from "react";
import { FaSearch, FaEye } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsers, deleteUser } from "../store/reducer/authReducer";


const UserDetailsModal = ({ user, onClose }) => {
  if (!user) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-xl p-6 overflow-y-auto max-h-[90vh]">
        <h2 className="text-xl font-bold text-[#183549] mb-4">
          User Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
          <p><strong>Name:</strong> {user.firstname} {user.lastname}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Mobile:</strong> {user.mobile}</p>

          <p><strong>Country:</strong> {user.country_name} ({user.country_code})</p>
          <p><strong>State:</strong> {user.state}</p>
          <p><strong>City:</strong> {user.city}</p>
          <p><strong>ZIP Code:</strong> {user.zip}</p>

          <p><strong>Address:</strong> {user.address || "N/A"}</p>

          <p><strong>User Role:</strong> {user.role}</p>
          <p><strong>Verified:</strong> {user.is_verified ? "Yes" : "No"}</p>
          <p><strong>Profile Completed:</strong> {user.profile_complete ? "Yes" : "No"}</p>

          <p><strong>Referral Code:</strong> {user.referral_code}</p>
          <p><strong>Referral Count:</strong> {user.referrals_count}</p>
          <p className="sm:col-span-2 break-all">
            <strong>Referral Link:</strong> {user.referral_link}
          </p>

          <p><strong>Credit:</strong> ₹{(user.credit || 0).toFixed(2)}</p>

          <p><strong>Joined At:</strong> {new Date(user.createdAt).toLocaleString()}</p>
          <p><strong>Last Updated:</strong> {new Date(user.updatedAt).toLocaleString()}</p>

          <p className="sm:col-span-2 break-all">
            <strong>User ID:</strong> {user._id}
          </p>
        </div>

        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md text-white
              bg-gradient-to-r from-[#1e3a8a] to-[#60a5fa]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};


const UserTableRow = ({ user, onView, onDelete }) => {
  const formatBalance = (balance) => `₹${(balance || 0).toFixed(2)}`;

  return (
    <tr className="border-b hover:bg-gray-50 transition">
      <td className="p-4">
        <div className="font-semibold text-gray-800">
          {user.firstname} {user.lastname}
        </div>
        <div className="text-sm text-gray-500">
          {user.email} • {user.mobile}
        </div>
      </td>

      <td className="p-4 text-sm">{user.country_code || "N/A"}</td>

      <td className="p-4 text-sm">
        {new Date(user.createdAt).toLocaleString()}
      </td>

      <td className="p-4 font-semibold text-[#f61f07]">
        {formatBalance(user.credit)}
      </td>

      <td className="p-4 flex gap-2">
        <button
          onClick={() => onView(user)}
          className="flex items-center px-3 py-2 text-sm font-medium text-white rounded-md
            bg-gradient-to-r from-[#1e3a8a] to-[#60a5fa]"
        >
          <FaEye className="mr-2" /> View
        </button>

        <button
          onClick={() => onDelete(user._id)}
          className="px-3 py-2 text-sm font-medium text-white rounded-md
            bg-gradient-to-r from-[#1e3a8a] to-[#60a5fa]"
        >
          Delete
        </button>
      </td>
    </tr>
  );
};


const ActiveUsers = () => {
  const dispatch = useDispatch();
  const { users = [], loading, error } = useSelector((state) => state.auth);


  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  const filteredUsers = users.filter(
    (u) =>
      u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.mobile?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
        <h1 className="text-2xl font-bold text-[#183549]">
          Active Users
        </h1>

        <div className="relative">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-64 border rounded-lg p-2.5 pl-4 text-sm
              focus:ring-2 focus:ring-[#f61f07] focus:border-[#f61f07]"
            placeholder="User Email or Mobile"
          />
          <span className="absolute right-3 top-3 text-gray-500">
            <FaSearch />
          </span>
        </div>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="text-center py-10 text-lg font-semibold text-[#f61f07]">
          Loading users...
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="text-center py-4 text-red-600 font-medium">
          {error}
        </div>
      )}

      {/* TABLE */}
      {!loading && filteredUsers.length > 0 && (
        <div className="overflow-x-auto shadow-xl rounded-xl bg-white">
          <table className="min-w-full">
            <thead className="bg-gradient-to-r from-[#1e3a8a] to-[#60a5fa] text-white">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase">User</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase">Country</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase">Joined</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase">Balance</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <UserTableRow
                  key={user._id}
                  user={user}
                  onView={(u) => {
                    setSelectedUser(u);
                    setShowModal(true);
                  }}
                  onDelete={async (id) => {
                    if (!window.confirm("Delete this user?")) return;
                    await dispatch(deleteUser(id));
                    dispatch(getAllUsers());
                  }}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && filteredUsers.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No users found.
        </div>
      )}

      {showModal && (
        <UserDetailsModal
          user={selectedUser}
          onClose={() => {
            setShowModal(false);
            setSelectedUser(null);
          }}
        />
      )}
    </div>
  );
};

export default ActiveUsers;
