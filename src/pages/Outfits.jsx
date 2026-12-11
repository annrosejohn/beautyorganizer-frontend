import React, { useEffect, useState } from 'react'
import { FileInput, Label } from "flowbite-react";
import faceless from '../assets/faceless.png'
import { Input } from '@mui/material';
import { addOutfitAPI, deleteOutfitAPI, getOutfitsAPI, uploadImageAPI } from '../services/apiServices';
import { useParams } from 'react-router-dom';



export default function Outfits() {

  const { userId } = useParams()

  const [topImage, setTopImage] = useState(null)
  const [bottomImage, setBottomImage] = useState(null)
  const [outfitName, setOutfitName] = useState('')
  const [outfits, setOutfits] = useState([])

  const handleDeleteOutfit = async (id) => {
    try {
      const response = await deleteOutfitAPI(id)
      if (response.status == 200) {
        alert('Outfit Deleted')
        fetchOutfits()
      }

    }
    catch (err) {
      console.log(err);

    }
  }

  const fetchOutfits = async () => {
    try {
      const response = await getOutfitsAPI()
      const userOutfits = response.data.filter((item) => item.userId == userId)
      setOutfits(userOutfits)
    }
    catch (err) {
      console.log(err);

    }
  }


  const handleSaveOutfit = async () => {
    try {
      if (!outfitName.trim()) {
        alert('Please enter an outfit name')
        return
      }

      if (!topImage || !bottomImage) {
        alert('Please upload both top and bottom images')
        return
      }

      const topUpload = await uploadImageAPI(topImage)
      const bottomUpload = await uploadImageAPI(bottomImage)

      console.log(topUpload.secure_url)
      console.log(bottomUpload.secure_url)

      const reqBody = {
        outfitName,
        topImage: topUpload.secure_url,
        bottomImage: bottomUpload.secure_url,
        userId
      }
      const result = await addOutfitAPI(reqBody)
      console.log(result)
      if (result.status === 201) {
        alert("Outfit Added")
        setTopImage(null)
        setBottomImage(null)
        setOutfitName('')
        fetchOutfits()
      }



    }

    catch (err) {
      console.log(err);

    }
  }




  useEffect(() => {
    fetchOutfits()
  }, [userId])

  return (
    <div className="bg-[#FAF7F2] px-10 py-10 mt-3">
      <div className="grid grid-cols-2 gap-8 max-w-7xl mx-auto">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif text-[#1E1A18]" data-aos="zoom-in-right" data-aos-duration="600" >
            Create Your Outfits
          </h1>
          <p className="text-sm text-[#6E655F] mt-3" data-aos="zoom-in-right" data-aos-duration="1200" >
            Mix and match your favourite pieces and save your stylish looks.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-10">
            <div>
              <h4 className="text-xl font-serif text-[#1E1A18] mb-3" >
                Import Top
              </h4>
              <div className="flex w-full items-center justify-center">
                <Label
                  htmlFor="top-file"
                  className="flex h-40 w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#CDBDB0] bg-[#F3EDE4] hover:bg-[#EDE3D8] transition"
                >

                  <div className="flex flex-col items-center justify-center pb-6 pt-5">
                    <svg
                      className="mb-4 h-8 w-8 text-gray-500 dark:text-gray-400"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 20 16"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                      />
                    </svg>
                    <p className="mb-2 text-sm text-[#6E655F]">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-[#9A8D83]">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
                  </div>
                  <FileInput id="top-file" className="hidden" onChange={(e) => setTopImage(e.target.files[0])} />
                </Label>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-serif text-[#1E1A18] mb-3">
                Import Bottom
              </h4>
              <div className="flex w-full items-center justify-center">
                <Label
                  htmlFor="bottom-file"
                  className="flex h-40 w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#CDBDB0] bg-[#F3EDE4] hover:bg-[#EDE3D8] transition"
                >

                  <div className="flex flex-col items-center justify-center pb-6 pt-5">
                    <svg
                      className="mb-4 h-8 w-8 text-gray-500 dark:text-gray-400"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 20 16"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                      />
                    </svg>
                    <p className="mb-2 text-sm text-[#6E655F]">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-[#9A8D83]">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
                  </div>
                  <FileInput id="bottom-file" className="hidden" onChange={(e) => setBottomImage(e.target.files[0])} />
                </Label>
              </div>

            </div>

          </div>
          <h4 className="text-xl font-serif text-[#1E1A18] mt-6 mb-2" >
            Outfit Name
          </h4>
          <Input id="outfit" type="text" placeholder="e.g. Casual" className="w-full h-12 px-4 rounded-lg border border-[#E6DDD3] bg-[#F3EDE4] text-[#1E1A18] placeholder:text-[#9A8D83] " required onChange={(e) => setOutfitName(e.target.value)} />
          <button className="mt-5 px-8 py-3 bg-[#1E1A18] text-[#FAF7F2] rounded-lg hover:bg-[#4F4742] transition" onClick={handleSaveOutfit} >
            Save Outfit
          </button>
        </div>

        <div className="relative w-full h-[500px] flex items-center justify-center bg-[#F3EDE4] rounded-2xl ">
          <img src={faceless} alt="" className="w-full h-full object-contain" />
          {topImage && (
            <img
              src={URL.createObjectURL(topImage)}
              alt="Top"
              className="absolute inset-0 w-full h-full object-contain"
            />
          )}
          {bottomImage && (
            <img
              src={URL.createObjectURL(bottomImage)}
              alt="Bottom"
              className="absolute inset-0 w-full h-full object-contain"
            />
          )}
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16">
        <h2 className="text-3xl font-serif text-[#1E1A18] mb-6">
          My Outfits
        </h2>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-3 gap-6">
        {outfits.map((item) => (
          <div key={item.id}>
            <div className="bg-[#F3EDE4] rounded-xl p-4">
              <h3 className="text-xl font-serif text-[#1E1A18] mb-3">
                {item.outfitName}
              </h3>

              <div className="relative w-full max-w-[220px] aspect-[2/3] mx-auto">
                <img
                  src={faceless}
                  alt="Mannequin"
                  className="absolute inset-0 w-full h-full object-contain"
                />

                <img
                  src={item.topImage}
                  alt="Top"
                  className="absolute inset-0 w-full h-full object-contain"
                />

                <img
                  src={item.bottomImage}
                  alt="Bottom"
                  className="absolute inset-0 w-full h-full object-contain"
                />
              </div>
              <button
                onClick={() => handleDeleteOutfit(item.id)}
                className="mt-3 px-4 py-2 bg-[#1E1A18] text-[#FAF7F2] rounded-lg hover:bg-[#4F4742] transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
