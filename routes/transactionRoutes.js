import express from "express";
import {
    addTransaction,
    getTransactions,
    updateTransaction,
    deleteTransaction
} from "../controllers/transactionController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all transactions & Add transaction
router
    .route("/")
    .get(protect, getTransactions)
    .post(protect, addTransaction);

// Update & Delete transaction
router
    .route("/:id")
    .put(protect, updateTransaction)
    .delete(protect, deleteTransaction);

export default router;