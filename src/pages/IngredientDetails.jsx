import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'


export default function IngredientDetails() {
    const { id } = useParams()
const [product, setProduct] = useState({})

const fetchProduct = async () => {
  const response = await fetch(`https://world.openbeautyfacts.org/api/v3/product/${id}.json`)
  const data = await response.json()

  setProduct(data.product)
  console.log(data.product.ingredients[0])
}
useEffect(() => {
  fetchProduct()
}, [])

  return (
       <div className="min-h-screen bg-[#FAF7F2] p-10">
      <div className="max-w-5xl mx-auto">

        <div className="flex flex-col md:flex-row gap-10 items-center">

          <img
            src={product.image_url}
            alt={product.product_name}
            className="w-64 h-64 object-contain rounded-xl"
          />

          <div>
            <h1 className="text-3xl font-serif text-[#1E1A18]">
              {product.product_name}
            </h1>

            <p className="text-[#6E655F] mt-2">
              {product.brands}
            </p>
          </div>

        </div>

        <div className="mt-12 bg-white p-8 rounded-xl border border-[#E6DDD3]">
          <h2 className="text-2xl font-serif text-[#1E1A18] mb-5">
            Ingredients
          </h2>

          {product.ingredients_text ? (
            <p className="text-[#6E655F] leading-8">
              {product.ingredients_text}
            </p>
          ) : (
            <p className="text-[#6E655F]">
              Ingredient information is not available for this product yet.
            </p>
          )}
        </div>

      
      </div>
    </div>

  )
}
