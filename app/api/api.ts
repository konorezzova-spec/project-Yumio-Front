import axios from "axios";

export const api = axios.create({
  baseURL: `${process.env.API_URL}/api`,
  // baseURL: "https://project-yumio-back.onrender.com/api",
  withCredentials: true,
});
