import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getAccessoriesAPI } from '../services/apiServices'
import { Card } from "flowbite-react";

export default function WardrobeFav() {
  const { userId } = useParams()
      const [favouriteProducts, setFavouriteProducts] = useState([])
  
      const fetchFavourites = async () => {
          try{
    const result = await getAccessoriesAPI()
  
    const userFavourites = result.data.filter(
      product => product.userId === userId && product.isFavourite === true
    )
  
    setFavouriteProducts(userFavourites)
  }
    catch(err){
      console.log(err);
      
  }
  }
  useEffect(() => {
    fetchFavourites()
  }, [userId])

  return (
     <div className="min-h-screen bg-[#FAF7F2] px-6 md:px-10 py-12">
            <div className="max-w-7xl mx-auto">
    
                <div className="mb-10">
                    <p className="text-xs uppercase tracking-[3px] text-[#9B8178] mb-3" data-aos="zoom-in-right" data-aos-duration="300" >
                        Your Personal Collection
                    </p>
                    <h1 className="text-4xl md:text-5xl font-serif text-[#1E1A18]" data-aos="zoom-in-right" data-aos-duration="600" >
                        My Favourites
                    </h1>
                    <p className="text-sm text-[#6E655F] mt-3" data-aos="zoom-in-right" data-aos-duration="1200" >
                        Your most-loved beauty essentials, all in one place.
                    </p>
    
                    <div className="mt-6 border-b border-[#E6DDD3] pb-4">
                        <p className="text-sm text-[#6E655F]">
                            {favouriteProducts.length} Favourite Products
                        </p>
                    </div>
                </div>
    
                {favouriteProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    
                        {favouriteProducts.map((product) => (
                            <Card key={product.id} className="border border-[#E6DDD3] shadow-none rounded-xl bg-white">
    
                                <div className="h-52 bg-[#F3EDE4] rounded-lg flex items-center justify-center overflow-hidden">
                                    <img src={product.image} alt={product.accessoriesName} className="w-full h-full object-contain p-4" />
                                </div>
    
                                <div className="space-y-2">
                                    <h2 className="text-xl font-serif text-[#1E1A18]">
                                        {product.accessoriesName}
                                    </h2>
                                    <p className="text-sm text-[#6E655F]">
                                        {product.brandName}
                                    </p>
    
                                    <div className="border-t border-[#E6DDD3] pt-3 flex justify-between items-center gap-2">
                                        <p className="font-medium text-[#1E1A18]">
                                            ₹{product.price}
                                        </p>
                                        <p className="text-xs text-[#6E655F]">
                                            Expiry: {product.expiryDate}
                                        </p>
                                    </div>
                                </div>
    
                            </Card>
                        ))}
    
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center py-24 border border-dashed border-[#E6DDD3] rounded-xl">
                        <span className="text-5xl text-[#B9A49A] mb-5">♡</span>
                        <h2 className="text-2xl font-serif text-[#1E1A18]">
                            No favourites yet
                        </h2>
                        <p className="text-sm text-[#6E655F] mt-3 max-w-sm">
                            Products you mark as favourites will appear here. Start building your collection of beauty essentials.
                        </p>
                    </div>
                )}
    
            </div>
        </div>
  )
}
