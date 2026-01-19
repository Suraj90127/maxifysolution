import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllContacts,
  deleteContact,
} from "../store/reducer/contactSlice";

const Contacts = () => {
  const dispatch = useDispatch();

  const { contacts = [], loading, deleteLoading, error } = useSelector(
    (state) => state.contacts || {}
  );


  console.log(contacts)

  

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    dispatch(getAllContacts());
  }, [dispatch]);

  // Open modal
  const openDeleteModal = (id) => {
    setSelectedId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    dispatch(deleteContact(selectedId));
    setShowDeleteModal(false);
    setSelectedId(null);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Contact Submissions</h1>

      {loading && <p className="text-blue-500">Loading contacts...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && contacts.length === 0 && (
        <p className="text-gray-500">No contacts found.</p>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {contacts.map((contact) => (
          <div
            key={contact._id}
            className="bg-white rounded-xl shadow p-5 border relative"
          >
            {/* DELETE BUTTON */}
            <button
              onClick={() => openDeleteModal(contact._id)}
              className="absolute top-3 right-3 text-sm px-3 py-1 rounded
                         bg-red-500 text-white hover:bg-red-600"
            >
              Delete
            </button>

            <h2 className="text-lg font-semibold mb-2">
              {contact.contactName}
            </h2>

            <p className="text-sm text-gray-600">📧 {contact.email}</p>
            <p className="text-sm text-gray-600">📞 {contact.phone}</p>

            <p className="text-sm text-gray-600 mt-2">
              🏠 {contact.street}, {contact.city} – {contact.postcode}
            </p>

            <p className="text-sm text-gray-700 mt-3">
              💡 <span className="font-medium">Idea:</span> {contact.idea}
            </p>

            <p className="text-xs text-gray-400 mt-4">
              {contact.createdAt
                ? new Date(contact.createdAt).toLocaleString()
                : "—"}
            </p>
          </div>
        ))}
      </div>

      {/* ================= DELETE MODAL ================= */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-sm p-6">
            <h2 className="text-lg font-semibold mb-3">
              Delete Contact?
            </h2>

            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this contact?
              This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded border"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                disabled={deleteLoading}
                className="px-4 py-2 rounded bg-red-500 text-white
                           hover:bg-red-600 disabled:opacity-50"
              >
                {deleteLoading ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contacts;
