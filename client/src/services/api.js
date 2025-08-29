import axios from 'axios'
const API_BASE_URL = process.env.REACT_APP_API_URL
console.log(API_BASE_URL)
// Helper function to handle API requests
export const apiRequest = async (method, endpoint, data = null, params = null) => {
    try {
        const response = await axios({
            method,
            url: `${API_BASE_URL}${endpoint}`,
            data,
            params,
            headers: { "Content-Type": "application/json" },
        });
        
        return response.data;
        
    } catch (err) {
        throw err.response?.data?.message || "An error occurred.";
    }
};