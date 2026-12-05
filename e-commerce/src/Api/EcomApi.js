// import { data } from "react-router-dom";
import { axiosInstance } from "./api";



export async function getProducts(){
    const res = await axiosInstance.get("/products/")
    if (res) {
        return res.data
    } else {
        console.log("error while fetch");
        
    }
}

export async function getProductsbyId(DIG){
    const res = await axiosInstance.get(`/products/${DIG}`)
    if (res) {
        return res.data
    } else {
        console.log("error while fetch");
        
    }
}





// https://fakestoreapi.com/products/  