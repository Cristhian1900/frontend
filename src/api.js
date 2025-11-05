import axios from "axios";

const API = axios.create({
  baseURL: "https://crud3-32x0.onrender.com/api/",
});

export default API;
