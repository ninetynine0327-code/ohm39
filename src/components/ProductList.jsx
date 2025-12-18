import React from 'react'
import ProductsCard from './ProductsCard'

const ProductList = (props) => {
  return (
    <>
      <section className='mb-5'>
        <h2 className='mb-4'>My Products</h2>
        <div className='row'>
          {props.prod.map((p) => (
            <ProductsCard
              key={p.id}
              name={p.name}
              category={p.category}
              dacr={p.desc}
              image={p.image}
            />
          ))}
        </div>
      </section>
    </>
  )
}

export default ProductList