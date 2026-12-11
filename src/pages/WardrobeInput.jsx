import React, { useEffect, useState } from 'react'
import AddCircleIcon from '@mui/icons-material/AddCircle';
import { Dropdown, DropdownItem } from "flowbite-react";
import { addAccessoriesAPI, updateAccessoriesAPI, uploadImageAPI } from '../services/apiServices';


export default function WardrobeInput({ handleClose, userId, fetchAccessories, selectedProduct }) {

  const [imagePreview, setImagePreview] = useState(null)
  const [image, setImage] = useState(null)
  const [accessoryName,setAccessoryName]=useState("")
   const [brandName, setBrandName] = useState("")
    const [category, setCategory] = useState("")
    const [price, setPrice] = useState("")
    const [purchaseDate, setPurchaseDate] = useState("")
    const [warrantyDate, setWarrantyDate] = useState("")
    const [description, setDescription] = useState("")

  const handleImageChange = (e) => {
    const file = e.target.files[0]

    setImage(file)
    setImagePreview(URL.createObjectURL(file))

  }

  const handleReset =()=>{
    setImagePreview(null)
    setImage(null)
    setAccessoryName("")
    setBrandName("")
    setCategory("")
    setPrice("")
    setPurchaseDate("")
    setWarrantyDate("")
    setDescription("")
    
  }

  
    const handleSubmit = async () => {
      try {
        if (!image && !selectedProduct) {
          alert("Please upload a product image")
          return
        }
  
  
        let imageUrl = selectedProduct?.image
  
        if (image) {
          const uploadResponse = await uploadImageAPI(image)
          imageUrl = uploadResponse.secure_url
        }
  
        const reqBody = {
          frequentlyUsed: selectedProduct?.frequentlyUsed || false,
          isFavourite: selectedProduct?.isFavourite || false,
          image: imageUrl,
          accessoryName,
          brandName,
          category,
          price,
          purchaseDate,
          warrantyDate,
          description,
          userId
        }
  
  
        let response
  
        if (selectedProduct) {
          response = await updateAccessoriesAPI(selectedProduct.id, reqBody)
        } else {
          response = await addAccessoriesAPI(reqBody)
        }
  
        console.log(response)
  
  
  
        if (response.status === 201 || response.status === 200) {
          alert("Product saved successfully")
          await fetchAccessories()
          handleClose()
        }
      }
      catch (err) {
        console.log(err);
  
      }
    }

     useEffect(() => {
        if (selectedProduct) {
          setAccessoryName(selectedProduct.accessoryName || "")
          setBrandName(selectedProduct.brandName || "")
          setCategory(selectedProduct.category || "")
          setPrice(selectedProduct.price || "")
          setPurchaseDate(selectedProduct.purchaseDate || "")
          setWarrantyDate(selectedProduct.warrantyDate || "")
          setDescription(selectedProduct.description || "")
          setImagePreview(selectedProduct.image || "")
        }
      }, [selectedProduct])
  

  return (
    <div className='p-10'>
      <div className='flex gap-4 p-4 items-center'>
        <div>
          <AddCircleIcon fontSize='large' sx={{ color: '#7952A1' }} />
        </div>
        <div>
          <h1 className='text-xl block font-bold text-[#7952A1]'>Add Accessory</h1>
          <p className='text-[#7952A1] text-sm'>Fill in the details to add a new accessory to your collection</p>
        </div>
      </div>

      <div className='flex gap-5 items-start '>
        <div className='w-[20%] shrink-0'>


          <div className="flex items-center justify-center w-full">
            <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-50 border-2 border-dashed border-[#C9B9D8] rounded-xl bg-[#FAF7FC] cursor-pointer hover:bg-[#F3EDF8] transition">
              <div className="flex flex-col items-center justify-center text-body pt-5 pb-6 p-5">
                <svg className="w-8 h-8 mb-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h3a3 3 0 0 0 0-6h-.025a5.56 5.56 0 0 0 .025-.5A5.5 5.5 0 0 0 7.207 9.021C7.137 9.017 7.071 9 7 9a4 4 0 1 0 0 8h2.167M12 19v-9m0 0-2 2m2-2 2 2" /></svg>
                <p className="mb-2 text-sm"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                <p className="text-xs">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
              </div>
              <input id="dropzone-file" type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
            </label>


          </div>

          <img src={imagePreview} className='ml-auto w-55 h-55 object-contain mt-3 mx-auto' alt="" />

        </div>
        <form className='flex-1 min-w-0 space-y-3 '>
          <label htmlFor="product_name" className="block text-sm font-semibold text-gray-700 mb-1">Accessory name</label>
          <input value={accessoryName} onChange={(e) => setAccessoryName(e.target.value)} type="text" id="product_name" className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition" placeholder="e.g. Vitamin C Serum" required />

          <label htmlFor="brand_name" className="block text-sm font-semibold text-gray-700 mb-1">Brand name</label>
          <input value={brandName} onChange={(e) => setBrandName(e.target.value)} type="text" id="brand_name" className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition" placeholder="e.g. Minimalist" required />

          {/* dropdown category  */}
          <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
          <div className="border border-gray-300 rounded-xl w-full p-2 [&_button]:text-gray-400 [&_button]:font-normal">
            <Dropdown label={category || "Select Category"} dismissOnClick={true} inline>
              <DropdownItem onClick={() => setCategory("Watches")}>Watches</DropdownItem>
              <DropdownItem onClick={() => setCategory("Glasses")}>Glasses</DropdownItem>
              <DropdownItem onClick={() => setCategory("Bags")}>Bags</DropdownItem>
              <DropdownItem onClick={() => setCategory("Jewellery")}>Jewellery</DropdownItem>
              <DropdownItem onClick={() => setCategory("Caps")}>Caps</DropdownItem>
            </Dropdown>
          </div>


          <div className='flex gap-3'>
            <div>

              <label htmlFor="price" className="block text-sm font-semibold text-gray-700 mb-1">Price (₹)</label>
              <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" id="price" className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition" placeholder="e.g. 599" pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}" required />
            </div>
            <div>

              <label htmlFor="purchase" className="block text-sm font-semibold text-gray-700 mb-1">Purchase Date</label>
              <input value={purchaseDate} onChange={(e) => setPurchaseDate(e.target.value)} type="date" id="purchase" className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition" placeholder="Select date" pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}" required />
            </div>
            <div>

              <label htmlFor="expiry" className="block text-sm font-semibold text-gray-700 mb-1">Warranty Expiry Date</label>
              <input value={warrantyDate} onChange={(e) => setWarrantyDate(e.target.value)} type="date" id="expiry" className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition" placeholder="Select date" pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}" required />
            </div>



          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} id="description" rows="2" className="w-full border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none" placeholder="Add a short description..." />
          </div>

          <div className='flex gap-5'>
            <button onClick={handleReset} type="reset" className="px-5 py-2 rounded-xl border border-[#C9B9D8] text-[#7952A1] font-semibold text-sm bg-[#FAF7FC] hover:bg-[#F3EDF8] transition">Reset</button>
            <button onClick={handleSubmit} type="button" className="px-5 py-2 rounded-xl bg-[#7952A1] text-white font-semibold text-sm hover:bg-[#68428E] shadow-sm transition">Save Products</button>
          </div>

        </form>
      </div>
    </div>
  )
}
