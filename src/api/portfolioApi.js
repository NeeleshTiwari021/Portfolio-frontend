import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/portfolio",
  timeout: 8000,
});

export const fetchPortfolio = async () => {
  const { data } = await API.get("/");
  return data;
};