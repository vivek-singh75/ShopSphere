import axios from "axios";
import { API_URL } from "./api.routes";

const axiosInstance = axios.create({
    baseURL: API_URL,
});

export default axiosInstance;