import axios from "axios";

/**
 * Api instance
 * @description Instance of axios for the API
 * @returns {AxiosInstance} - The api instance
 */
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
});

export default api;
