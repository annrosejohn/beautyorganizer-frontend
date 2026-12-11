import React from 'react'
import { Box, Button, Typography } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import 'aos/dist/aos.css'



export default function Dashboard() {
    const navigate = useNavigate()

    const {userId} =useParams()
    console.log(userId);
    
  return (
    <div>
      
      {/* personalised  */}

      <div className="bg-[#F4EDE3]">
        <Box sx={{ width: "100%", display: "flex", flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', py: 8, px: 3 }}>
          <Typography sx={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.75rem', color: '#6E655F' }} data-aos="fade-up" data-aos-duration="300">Your Space, Your Essentials</Typography>
          <Typography variant='h4' sx={{ fontFamily: 'Georgia, serif', color: '#1E1A18', lineHeight: 1.12, mt: 1 }}data-aos="fade-up"data-aos-duration="500" >Everything you love, beautifully organized.</Typography>
          <Typography sx={{ color: '#4F4742', mt: 1 }}data-aos="fade-up"data-aos-duration="700">One personal space for your beauty collection and everyday accessories.</Typography>
        </Box>

        <div className="flex justify-center items-stretch gap-12 px-8  flex-wrap">
          <div className="bg-[#FAF7F2] w-full max-w-md p-6 rounded-xl shadow-sm mb-16" data-aos="fade-up">

            <img className="w-full h-64 object-cover rounded-lg" src="https://i.pinimg.com/736x/e9/13/b4/e913b411f4aead318b538e5d491b44d9.jpg" alt="" />
            <h5 className="font-serif text-2xl text-[#1E1A18] mt-5 mb-3">Beauty Organizer</h5>
            <p className="text-sm text-[#6E655F] leading-7 mb-6">Keep track of your skincare and makeup collection, purchase dates, opening dates, and expiry reminders.</p>
            <button className='px-7 py-3 bg-[#1E1A18] text-[#FAF7F2] rounded-full text-sm tracking-wide transition-all duration-300 hover:bg-[#F3EDE4] hover:text-[#1E1A18] border border-[#1E1A18]' onClick={() => navigate(`/products/${userId}`)}>Explore Organizer</button>
          </div>


          <div className="bg-[#FAF7F2] w-full max-w-md p-6 rounded-xl shadow-sm mb-16"  data-aos="fade-up">

            <img className="w-full h-64 object-cover rounded-lg" src="https://i.pinimg.com/736x/81/70/21/81702172be9b9164da5db5fef2f9d71d.jpg" alt="" />
            <h5 className="font-serif text-2xl text-[#1E1A18] mt-5 mb-3" >My Wardrobe</h5>
            <p className="text-sm text-[#6E655F] leading-7 mb-6">Your personal collection, thoughtfully organized. Keep your accessories and everyday essentials in one place.</p>
            <button className='px-7 py-3 bg-[#1E1A18] text-[#FAF7F2] rounded-full text-sm tracking-wide transition-all duration-300 hover:bg-[#F3EDE4] hover:text-[#1E1A18] border border-[#1E1A18]' onClick={() => navigate(`/wardrobe/${userId}`)}>Explore Wardrobe</button>
          </div>

          <div className="bg-[#FAF7F2] w-full max-w-md p-6 rounded-xl shadow-sm mb-16"  data-aos="fade-up">

            <img className="w-full h-64 object-cover rounded-lg" src="https://i.pinimg.com/736x/3a/7a/fe/3a7afe84fadb7184182d32cea06096b3.jpg" alt="" />
            <h5 className="font-serif text-2xl text-[#1E1A18] mt-5 mb-3" >My Outfit Collection</h5>
            <p className="text-sm text-[#6E655F] leading-7 mb-6">Curated looks for every occasion. Mix, match, and save your favorite combinations so you always know what to wear.</p>
            <button className='px-7 py-3 bg-[#1E1A18] text-[#FAF7F2] rounded-full text-sm tracking-wide transition-all duration-300 hover:bg-[#F3EDE4] hover:text-[#1E1A18] border border-[#1E1A18]' onClick={() => navigate(`/outfits/${userId}`)}>Explore Outfits</button>
          </div>

        </div>

      </div>
    </div>
  )
}
