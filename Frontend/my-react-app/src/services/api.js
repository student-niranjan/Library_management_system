import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // your backend URL
  timeout: 10000, // 10 seconds timeout
  headers: {
    "Content-Type": "application/json",
  },      
}); 
API.interceptors.request.use(
  (config) => {
    // You can add authorization headers or other custom headers here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);  

API.interceptors.response.use(
  (response) => {
    return response;        
      (error) => {
    return Promise.reject(error);
  }   }
);
  
export default API;
