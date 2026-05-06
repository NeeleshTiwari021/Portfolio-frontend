import axios from "axios";

const API = axios.create({
  baseURL: "https://portfolio-backend-ci98.onrender.com/api/portfolio",
  timeout: 8000,
});

export const fetchPortfolio = async () => {
  const { data } = await API.get("/");
  return data;
};