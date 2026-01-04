import expenseSchema from "../models/expenseSchema.js";

export const addExpense = async (req, res) => {
    try {
        const { title, amount, category } = req.body;
        const newExpress = await expenseSchema.create({
            title: title,
            amount: amount,
            category: category,
        });
        res.json({ success: true, message: "New entry added!" })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Some internal error" });
    }
};
export const getExpense = async (req, res) => {
    try {
        const allExpense = await expenseSchema.find();
        res.json({ success: true, expenses: allExpense });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Some internal error" });
    }
}
export const deleteExpense = async (req, res) => {
    try {
        const expense = await expenseSchema.findById(req.params.id);
        if (!expense) {
            res.json({ success: false, message: "Entry not found!" })
        } else {
            await expenseSchema.findByIdAndDelete(req.params.id);
            res.json({ success: true, message: "Entry delete!" })
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Some internal error" });
    }
}
export const updateExpense = async (req, res) => {
    try {
        const expense = await expenseSchema.findById(req.params.id);
        if (!expense) {
            res.json({ success: false, message: "Entry not found!" })
        } else {
            const modiefiedExpense = {};
            const { title, amount, category } = req.body;
            if (title) modiefiedExpense.title = title;
            if (amount) modiefiedExpense.amount = amount;
            if (category) modiefiedExpense.category = category;
            await expenseSchema.findByIdAndUpdate(req.params.id, modiefiedExpense);
            res.json({ success: true, message: "Entry update" });
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Some internal error" });
    }
}
export const getsingleExpense = async (req, res) => {
    try {
        const expense = await expenseSchema.findById(req.params.id);
        res.json({ success: true, expenseDetails: expense });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Some internal error" });
    }
}