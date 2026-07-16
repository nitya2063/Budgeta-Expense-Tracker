import API from "./api";


// Add transaction
export const addTransaction = async(transactionData)=>{

    const response = await API.post(
        "/transactions",
        transactionData
    );

    return response.data;
};


// Get transactions
export const getTransactions = async()=>{

    const response = await API.get(
        "/transactions"
    );

    return response.data;
};


// Delete transaction
export const deleteTransaction = async(id)=>{

    const response = await API.delete(
        `/transactions/${id}`
    );

    return response.data;
};


// Update transaction
export const updateTransaction = async(id,data)=>{

    const response = await API.put(
        `/transactions/${id}`,
        data
    );

    return response.data;
};