import axios from "axios";

const API = axios.create({
  baseURL: "https://task-tracker-backend-2jeg.onrender.com",
});

export default API;
