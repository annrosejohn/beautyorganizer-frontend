import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ingredient from '../assets/ingredient.png'


export default function IngredientChecker() {
  const [searchTerm, setSearchTerm] = useState('')
  const [products, setProducts] = useState([])
  const navigate=useNavigate()

  const handleSearch = async () => {
     console.log(searchTerm)
    const url = `https://world.openbeautyfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(searchTerm)}&json=true`
    const response = await fetch(url)
    const data = await response.json()
    setProducts(data.products)
}



  return (
    <div className="mt-10 ml-10 mr-10">
       <p className="text-xs uppercase tracking-[3px] text-[#9B8178] mb-3" data-aos="zoom-in-right" data-aos-duration="300" >
                    What's Really Inside?
                </p>

                <h1 className="text-4xl md:text-5xl font-serif text-[#1E1A18]" data-aos="zoom-in-right" data-aos-duration="600" >
                    Ingredient Checker
                </h1>

                <p className="text-sm text-[#6E655F] mt-3"data-aos="zoom-in-right" data-aos-duration="1200" >
                    Discover the ingredients behind your favourite beauty products.
                </p>

                <form className="w-[65%] ml-10 mt-8">   
    <label htmlFor="search" className="block mb-2.5 text-sm font-medium text-heading sr-only ">Search</label>
    <div className="relative">
        <div className="absolute inset-y-0 start-0 flex items-center ps-4 pointer-events-none">
            <i className="fa-solid fa-magnifying-glass text-[#6E655F]"></i>
        </div>
        <input type="search" id="search" className="block w-full p-4 ps-11 pr-28 bg-white border border-[#E6DDD3] text-[#1E1A18] text-sm rounded-lg focus:ring-1 focus:ring-[#9B8178] focus:border-[#9B8178] placeholder:text-[#9B918A] shadow-sm" placeholder="Search by product,name or brand" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} required />
        <button type="button" className="absolute end-2 bottom-2 text-white bg-[#1E1A18] hover:bg-[#4F4742] font-medium rounded-md text-sm px-5 py-2" onClick={handleSearch}>Search</button>
    </div>
</form>
{products.length === 0 ? (
  <div className="flex justify-center mt-10">
    <img
      src={ingredient}
      alt="Search for beauty products"
      className="w-80 h-80 object-contain"
    />
  </div>
) : (
  <div className="mt-8 grid grid-cols-3 gap-6">
    {products.map((product) => (
      <div key={product.id} className="flex items-center bg-white p-5 border border-[#E6DDD3] rounded-lg shadow-sm">
            <img
                className="object-contain w-32 h-40 rounded-lg"
                src={product.image_url}
                alt={product.product_name}
            />
            <div className="flex flex-col justify-between p-4">
                <h5 className="mb-2 text-xl font-serif text-[#1E1A18]">
                    {product.product_name}
                </h5>
                <p className="mb-5 text-sm text-[#6E655F]">
                    {product.brands}
                </p>
                <button className="w-fit bg-[#1E1A18] text-white rounded-md px-4 py-2 text-sm hover:bg-[#4F4742]" onClick={() => navigate(`/ingredient-details/${product.code}`)}>
                    Check Ingredients
                </button>
            </div>
        </div>
    ))}
  </div>
)}


    </div>
  )
}
