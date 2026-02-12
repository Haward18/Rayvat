import axios from "axios";

const API = axios.create({
  baseURL: "https://dummyjson.com",
//   withCredentials: true, // 👈 same as credentials: include
});

export default API;
