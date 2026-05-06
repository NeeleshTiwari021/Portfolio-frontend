import axios from "axios";

export const sendContactMessage = async (formData) => {
  return axios.post(
    "http://localhost:5000/api/contact/send",
    formData
  );
};