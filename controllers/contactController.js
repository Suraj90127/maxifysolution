const Contact = require("../models/Contact");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: "djkkjx9ry",
  api_key: "137867966447137",
  api_secret: "9G1XkPYT5-uIvNevvNrA3fCKxQg",
  secure: true,
});

const submitContactForm = async (req, res) => {
  const { contactName, street, city, postcode, phone, email, idea, nda } =
    req.body;

  const file = req.file;
  try {
    let fileUrl = null;

    if (file) {
      const result = await cloudinary.uploader.upload(file.path);
      fileUrl = result.secure_url;

    }
    const newContact = new Contact({
      contactName,
      street,
      city,
      postcode,
      phone,
      email,
      idea,
      nda,
      filePath: fileUrl,
    });

    await newContact.save();
    res.status(201).json({ message: "Contact saved successfully!" });
  } catch (error) {
    console.error("Error:", error);
    res
      .status(500)
      .json({ error: "An error occurred while saving the contact." });
  }
};


// ===============================
// GET ALL CONTACTS
// ===============================
const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });



    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    console.error("Get Contacts Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch contacts",
    });
  }
};

// ===============================
// DELETE CONTACT BY ID
// ===============================
const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await Contact.findById(id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    await Contact.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Contact deleted successfully",
    });
  } catch (error) {
    console.error("Delete Contact Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete contact",
    });
  }
};



module.exports = {
  submitContactForm,
    getAllContacts,
    deleteContact,
};