import express from "express";
import {
    addExpense,
    deleteExpense,
    getExpense,
    getsingleExpense,
    updateExpense
} from "../Controllers/ExpenseControllers.js";
const router = express.Router();

router.post("/insert", addExpense);
router.get("/view-all", getExpense);
router.get("/view/:id", getsingleExpense);
router.put("/edit/:id", updateExpense);
router.delete("/delete/:id", deleteExpense);

export default router;