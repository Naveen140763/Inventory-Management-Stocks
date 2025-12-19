import axios from "axios";

const BASE_URL = "http://localhost:8080";

export const addProduct = (product) => {
  return axios.post(`${BASE_URL}/AddProduct`, product);
};

export const getProductById = (productId) => {
  return axios.get(`${BASE_URL}/Display/${productId}`);
};
