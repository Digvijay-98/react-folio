import axios, { create } from "axios";

export const axiosInstance = create({
    baseURL:"https://fakestoreapi.com",
    headers: { "Content-Type": "application/json" }
})