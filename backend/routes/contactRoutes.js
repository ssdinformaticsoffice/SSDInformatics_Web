import express from "express";
import {
  createContact,
  getAllContacts,
  deleteContact,
} from "../controllers/contactController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

// Public Route (Website Contact Form)
router.post("/", createContact);
router.post("/create", createContact);

// Admin Route (Get All Messages)
router.get("/", getAllContacts);

// Admin Route (Delete Message)
router.delete("/:id", auth, deleteContact);

export default router;