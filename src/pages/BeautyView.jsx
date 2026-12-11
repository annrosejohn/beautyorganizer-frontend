
import React from 'react'
import { Typography } from '@mui/material'

export default function BeautyView({ viewProduct }) {

  if (!viewProduct) return null

  return (
    <>
    
      <div className="flex justify-center mb-5">
        <img
          src={viewProduct.image}
          alt={viewProduct.productName}
          className="w-55 h-55 object-contain"
        />
      </div>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">

    
      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Product Name
        </label>
        <Typography>{viewProduct.productName || 'N/A'}</Typography>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Brand Name
        </label>
        <Typography>{viewProduct.brandName || 'N/A'}</Typography>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Category
        </label>
        <Typography>{viewProduct.category || 'N/A'}</Typography>
      </div>

       <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Price (₹)
          </label>
          <Typography>{viewProduct.price || 'N/A'}</Typography>
        </div>

         <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Purchase Date
          </label>
          <Typography>{viewProduct.purchaseDate || 'N/A'}</Typography>
        </div>
    
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Expiry Date
          </label>
          <Typography>{viewProduct.expiryDate || 'N/A'}</Typography>
        </div>


      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Description
        </label>
        <Typography>{viewProduct.description || 'N/A'}</Typography>
      </div>

    </div>
    </>
  )
}
