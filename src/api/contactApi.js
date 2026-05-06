import axios from "axios";

export const sendContactMessage = async (formData) => {
  return axios.post(
    "https://portfolio-backend-ci98.onrender.com/api/contact/send",
    formData
  );
};