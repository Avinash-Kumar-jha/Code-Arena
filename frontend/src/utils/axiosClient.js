// utils/axiosClient.js
import axios from "axios"

const axiosClient = axios.create({
    baseURL: "http://localhost:5000",   // 👈 yaha backend port daalo (index.js ka)
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

export default axiosClient;
