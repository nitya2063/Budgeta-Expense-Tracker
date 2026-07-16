import Transaction from "../models/Transaction.js";


// Add Transaction
const addTransaction = async (req, res) => {
    try {

        const { type, category, amount, description, date } = req.body;

        const transaction = await Transaction.create({
            user: req.user._id,
            type,
            category,
            amount,
            description,
            date
        });

        res.status(201).json(transaction);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};



// Get Transactions
const getTransactions = async (req, res) => {
    try {

        console.log("USER ID FROM TOKEN:", req.user._id);


        const transactions = await Transaction.find({
            user: req.user._id
        });


        console.log("FOUND TRANSACTIONS:", transactions);


        res.status(200).json(transactions);


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};



// Update Transaction
const updateTransaction = async (req, res) => {
    try {

        const transaction = await Transaction.findById(req.params.id);


        if (!transaction) {
            return res.status(404).json({
                message:"Transaction not found"
            });
        }


        const updated = await Transaction.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true
            }
        );


        res.json(updated);


    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }
};



// Delete Transaction
const deleteTransaction = async(req,res)=>{
    try{

        const transaction = await Transaction.findById(req.params.id);


        if(!transaction){
            return res.status(404).json({
                message:"Transaction not found"
            });
        }


        await transaction.deleteOne();


        res.json({
            message:"Deleted successfully"
        });


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }
};



// Export
export {
    addTransaction,
    getTransactions,
    updateTransaction,
    deleteTransaction
};