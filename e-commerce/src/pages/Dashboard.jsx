// import React from 'react'
import { getProducts } from "../Api/EcomApi"
import { useEffect, useState } from "react"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import ProductList from "../components/ProductList"
import GameCoinCollector from "../components/GameCoinCollector"

const Dashboard = ({loggedUser}) => {

    const [products, setproducts] = useState([])
    const [category, setcategory] = useState()
    
    async function fetchData(){
      const data = await getProducts()
      setproducts(data)
      const cats = [...new Set(data.map((p) => p.category))]
      setcategory(cats)
    }

    useEffect(()=>{
      fetchData()
    },[])

  return (
     <>
    <Navbar loggedUser={loggedUser} />

    <ProductList  products={products}  category={category}/>

    <Footer />

    <GameCoinCollector />
</>
  )
}

export default Dashboard