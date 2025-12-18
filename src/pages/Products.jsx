import React from 'react'
import ProductList from '../components/ProductList'
import products from '../Data/products'

const Products = () => {
  return (
   <div className='container my-5'>
    <ProductList prod={products}/>
   </div>
  )
}

export default Products