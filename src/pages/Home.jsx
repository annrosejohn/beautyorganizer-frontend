import React from 'react'
import banner from '../assets/banner.png'
import { Box, Button, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import 'aos/dist/aos.css'
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import beauty from '../assets/beauty.jpg'
import accessories from '../assets/accessories.jpg'
import outfit from '../assets/outfit.jpg'
import ingredient from '../assets/ingredient.jpg'
import './Home.css' 
import { Accordion, AccordionPanel ,AccordionTitle, AccordionContent } from "flowbite-react";



export default function Home() {
  const navigate = useNavigate()
  const cardsRef = useRef(null)

  useEffect(() => {
  const cards = cardsRef.current.querySelectorAll('.essenza-card')
  const cleanups = []

  cards.forEach((card) => {
    const info = card.querySelector('.information')
    const silhouette = card.querySelector('.silhouette .cover')

    gsap.set(info, { yPercent: 100 })

    const tl = gsap.timeline({ paused: true })

    tl.to(info, { yPercent: 0, duration: 0.5 })
      .to(silhouette, { opacity: 0, duration: 0.5 }, 0)

    const handleEnter = () => tl.play()
    const handleLeave = () => tl.reverse()

    card.addEventListener('mouseenter', handleEnter)
    card.addEventListener('mouseleave', handleLeave)

    cleanups.push(() => {
      card.removeEventListener('mouseenter', handleEnter)
      card.removeEventListener('mouseleave', handleLeave)
      tl.kill()
    })
  })

  return () => cleanups.forEach((cleanup) => cleanup())

}, [])

  return (
    <>
      {/* hero section  */}

      <Box id="home" sx={{ position: 'relative', minHeight: { xs: 440, md: 660 }, display: 'flex', alignItems: 'center', backgroundImage: `url(${banner})`, backgroundSize: 'cover', backgroundPosition: 'right center', borderBottom: '1px solid #E6DDD3' }}>
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(250,247,242,0.92) 0%, rgba(250,247,242,0.72) 45%, rgba(250,247,242,0) 75%)' }} />

        {/* width: { xs: '90%', sm: '75%', md: '40%' },ml: { xs: 3, sm: 5, md: 8 },mr: { xs: 3, sm: 0 } */}
        <Box sx={{ position: 'relative', zIndex: 2, width: '40%', ml: 8 }}>
          <Typography sx={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.75rem', color: '#6E655F' }} data-aos="fade-right"
     data-aos-easing="ease-in-sine" >YOUR PERSONAL BEAUTY SPACE</Typography>
          {/* fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.5rem' } */}
          <Typography variant='h2' sx={{ fontFamily: 'Georgia, serif', color: '#1E1A18', lineHeight: 1.12, mt: 3 }} data-aos="fade-right"
      data-aos-delay="500"
     data-aos-easing="ease-in-sine">Curate Your Beauty. Define Your Style.</Typography>
          <Typography sx={{ color: '#4F4742', mt: 2 }} data-aos="fade-right"
      data-aos-delay="600"
     data-aos-easing="ease-in-sine">Organize your beauty essentials, explore your personal collection, and discover what goes into the products you use.</Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 3 }}>
            <Button sx={{
              backgroundColor: '#1E1A18', color: '#FAF7F2', borderRadius: '999px', textTransform: 'none', letterSpacing: '0.09em', p: 1.5, '&:hover': {
                backgroundColor: 'transparent', color: '#1E1A18', border: '1px solid #1E1A18'
              }
            }} onClick={() => navigate('/register')}  data-aos="zoom-in" data-aos-delay="800">Register</Button>
            <Button variant="outlined" sx={{
              border: '1px solid #1E1A18', color: '#1E1A18', borderRadius: '999px', letterSpacing: '0.2em', textTransform: 'none', '&:hover': {
                backgroundColor: '#1E1A18', color: '#FAF7F2'
              }
            }} onClick={() => navigate('/login')}  data-aos="zoom-in" data-aos-delay="1000">Login</Button>
          </Box>
        </Box>
      </Box>
      {/* about us  */}
      <Box id="about" sx={{ textAlign: 'center', py: 8, px: 3 }}>
  <Typography sx={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.75rem', color: '#6E655F' }} data-aos="fade-up">
    GET TO KNOW ESSENZA
  </Typography>

  <Typography variant="h3" sx={{ fontFamily: 'Georgia, serif', color: '#1E1A18', mt: 2 }} data-aos="fade-up" data-aos-delay="200">
    Beauty, Organized. Choices, Informed.
  </Typography>

    <Typography sx={{ color: '#4F4742', fontSize: '1rem', lineHeight: 1.9 }} data-aos="fade-up" data-aos-delay="400" >
      ESSENZA is your personal space to organize your beauty essentials, manage your accessories and explore the ingredients behind the products you use. It brings everything together to help you stay organized and make more informed beauty choices.
    </Typography>
</Box>
<div ref={cardsRef} className="flex justify-center gap-6">


<div className="essenza-card">
  <div className="silhouette">
    <img src={accessories} alt="Beauty products" />
    <div className="cover"></div>
  </div>

  <div className="card">
    

    <div className="information">
      <h2>Accessory Collection</h2>
      <p>Organize your favourite accessories, keep track of your personal pieces, and manage your collection in one convenient place.</p>
    </div>
  </div>
</div>

<div className="essenza-card">
  <div className="silhouette">
    <img src={beauty} alt="Beauty products" />
    <div className="cover"></div>
  </div>

  <div className="card">
    

    <div className="information">
      <h2>Beauty Organizer</h2>
      <p>Organize your beauty essentials, track expiry dates and keep your personal collection in one place.</p>
    </div>
  </div>
</div>

<div className="essenza-card">
  <div className="silhouette">
    <img src={outfit} alt="Beauty products" />
    <div className="cover"></div>
  </div>

  <div className="card">
    

    <div className="information">
       <h2>Outfit Inspiration</h2>
      <p>Explore outfit ideas, organize your favourite looks, and bring together pieces that reflect your personal style.</p>
    </div>
  </div>
</div>

<div className="essenza-card">
  <div className="silhouette">
    <img src={ingredient} alt="Beauty products" />
    <div className="cover"></div>
  </div>

  <div className="card">
    

    <div className="information">
      <h2>Ingredient Checker</h2>
      <p>Discover what's inside your beauty products, understand ingredient benefits, and explore potential risks to make more informed choices.</p>
    </div>
  </div>
</div>
  
</div>

      {/* ingredient checker  heading*/}
      <Box id="ingredient" sx={{ width: "100%", display: "flex", flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', py: 8, px: 3 }}>
        <Typography sx={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.75rem', color: '#6E655F' }}data-aos="fade-up">The Essenza Checker</Typography>
        <Typography variant='h4' sx={{ fontFamily: 'Georgia, serif', color: '#1E1A18', lineHeight: 1.12, mt: 1 }}data-aos="fade-up">What's really inside your beauty products?</Typography>
        <Typography sx={{ color: '#4F4742', mt: 1, width: '75%' }}data-aos="fade-up">Look beyond labels, trends, and marketing claims. Explore ingredients, understand their purpose, and learn about potential concerns backed by available evidence.</Typography>
      </Box>
      {/* ingredient checker  */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center px-8 py-12">
        {/* <div><img src="https://i.pinimg.com/736x/f8/47/83/f84783794730dac407aa0ee7ce1d9260.jpg" alt="" /></div> */}
        <div className="w-full h-[420px] overflow-hidden rounded-lg"><img src="https://i.pinimg.com/1200x/57/2d/74/572d7402deb29a0e15e4f77af1def045.jpg" alt=""  data-aos="zoom-in-right" /></div>
        <div className="flex flex-col items-center text-center">
          <h1 className="font-serif text-sm tracking-[0.2em] text-[#A18F80]">Step 1</h1><p className="text-sm text-[#6E655F] mt-1">Enter a product or ingredient name</p>
          <br /><br />
          <h1 className="font-serif text-sm tracking-[0.2em] text-[#A18F80]">Step 2</h1><p className="text-sm text-[#6E655F] mt-1">View the ingredients and their details.</p>
          <br /><br />
          <h1 className="font-serif text-sm tracking-[0.2em] text-[#A18F80]">Step 3</h1><p className="text-sm text-[#6E655F] mt-1">Discover their uses and benefits</p>
          <br /><br />
          <h1 className="font-serif text-sm tracking-[0.2em] text-[#A18F80]">Step 4</h1><p className="text-sm text-[#6E655F] mt-1">Learn about possible risks and precautions.</p>
          <br /><br />
          <button data-aos="zoom-in" data-aos-delay="300" className='px-7 py-3 bg-[#1E1A18] text-[#FAF7F2] rounded-full text-sm tracking-wide transition-all duration-300 hover:bg-[#F3EDE4] hover:text-[#1E1A18] border border-[#1E1A18]' onClick={() => navigate('/checker')}>Explore Ingredient Checker</button>
        </div>
        <div className="w-full h-[420px] overflow-hidden rounded-lg"><img src="https://i.pinimg.com/1200x/53/85/98/538598d2d51086cb068e60a510b4f751.jpg" alt=""  data-aos="zoom-in-left" /></div>
      </div>

      {/* story  */}

      <Box id="story" sx={{ backgroundColor: '#F3EDE4', textAlign: 'center', px: { xs: 3, md: 15 }, py: 12 }}>
  <Typography sx={{ textTransform: 'uppercase', letterSpacing: '0.25em', fontSize: '0.75rem', color: '#6E655F' }}>ABOUT ESSENZA</Typography>
  <Typography variant="h3" sx={{ fontFamily: 'Georgia, serif', color: '#1E1A18', mt: 3, mb: 4 }}>A More Thoughtful Approach to Beauty</Typography>
  <Typography sx={{ color: '#4F4742', fontSize: '1rem', lineHeight: 2, maxWidth: '850px', mx: 'auto' }}>
    ESSENZA was created to bring organization and awareness into everyday beauty routines. It offers a space to manage personal beauty products and accessories, keep track of collections, and understand the ingredients behind the products we use. By bringing these experiences together, ESSENZA encourages a more organized, informed and thoughtful approach to personal beauty.
  </Typography>
  <Button data-aos="zoom-in" data-aos-delay="300" onClick={() => navigate('/register')} sx={{ mt: 4, px: 4, py: 1.5, backgroundColor: '#1E1A18', color: '#FAF7F2', borderRadius: '999px', textTransform: 'none', '&:hover': { backgroundColor: '#6E655F' } }}>Get Started</Button>
</Box>

      {/* gallery */}
      <div  id="gallery" className="flex justify-center items-center gap-14 py-16 px-4">
        <div className="w-24 h-24 rounded-full overflow-hidden"><img data-aos="fade-right" data-aos-duration='500' src="https://i.pinimg.com/736x/13/a1/09/13a109360d525b03a4044b8054b4ef34.jpg" alt="" /></div>
        <div className="w-28 h-28 rounded-full overflow-hidden"><img data-aos="fade-right" data-aos-duration='600'  src="https://i.pinimg.com/736x/e9/13/b4/e913b411f4aead318b538e5d491b44d9.jpg" alt="" /></div>
        <div className="w-36 h-36 rounded-full overflow-hidden"><img data-aos="fade-right" data-aos-duration='700'  src="https://i.pinimg.com/736x/f8/49/17/f849177db32f03f2b99e58f05e8c3bf8.jpg" alt="" /></div>
        <div className="w-42 h-42 rounded-full overflow-hidden"><img data-aos="fade-right" data-aos-duration='800'  src="https://i.pinimg.com/736x/a2/cb/a5/a2cba576767dca322883db12bed18d1e.jpg" alt="" /></div>
        <div className="w-42 h-42 rounded-full overflow-hidden"><img data-aos="fade-right" data-aos-duration='900'  src="https://i.pinimg.com/736x/ea/b9/5f/eab95f2ea2058e9067fffd9a64fd6f3c.jpg" alt="" /></div>
        <div className="w-36 h-36 rounded-full overflow-hidden"><img data-aos="fade-right" data-aos-duration='1000'  src="https://i.pinimg.com/736x/35/e7/17/35e717670e5071c9b32943d98e9c53e0.jpg" alt="" /></div>
        <div className="w-28 h-28 rounded-full overflow-hidden"><img data-aos="fade-right" data-aos-duration='1100'  src="https://i.pinimg.com/736x/f9/60/e9/f960e9b8c803ef4476eecdadb52b231d.jpg" alt="" /></div>
        <div className="w-24 h-24 rounded-full overflow-hidden"><img data-aos="fade-right" data-aos-duration='1200'  src="https://i.pinimg.com/736x/a7/ec/be/a7ecbe1394cc6a10bb3399b77ce3aa97.jpg" alt="" /></div>
      </div>

<section id="faq" className="bg-[#FAF7F2] px-6 md:px-16 py-20">
  <div className="max-w-4xl mx-auto">
    <div className="text-center mb-12">
      
      <h2 className="text-4xl font-serif text-[#1E1A18]">
        Frequently Asked Questions
      </h2>
      
    </div>

     <Accordion alwaysOpen={false} className="border border-[#E6DDD3] rounded-lg">
  <AccordionPanel>
    <AccordionTitle className="text-[#1E1A18] bg-[#FAF7F2] hover:bg-[#F3EDE4] focus:ring-0 [&:not(.collapsed)]:bg-[#FAF7F2] [&:not(.collapsed)]:text-[#1E1A18]">What is ESSENZA?</AccordionTitle>
    <AccordionContent>
      ESSENZA is a personal beauty and accessories organizer that helps you manage your collections and make more informed beauty choices.
    </AccordionContent>
  </AccordionPanel>

  <AccordionPanel>
    <AccordionTitle className="text-[#1E1A18] bg-[#FAF7F2] hover:bg-[#F3EDE4] focus:ring-0 [&:not(.collapsed)]:bg-[#FAF7F2] [&:not(.collapsed)]:text-[#1E1A18]">Do I need an account to use ESSENZA?</AccordionTitle>
    <AccordionContent>
      You can explore the available features, but you need to register and log in to save and manage your personal collections.
    </AccordionContent>
  </AccordionPanel>

  <AccordionPanel>
    <AccordionTitle className="text-[#1E1A18] bg-[#FAF7F2] hover:bg-[#F3EDE4] focus:ring-0 [&:not(.collapsed)]:bg-[#FAF7F2] [&:not(.collapsed)]:text-[#1E1A18]">Can I manage my beauty products and accessories?</AccordionTitle>
    <AccordionContent>
      Yes! You can add, view, edit and delete your beauty products and accessories in your personal collection.
    </AccordionContent>
  </AccordionPanel>

  <AccordionPanel>
    <AccordionTitle className="text-[#1E1A18] bg-[#FAF7F2] hover:bg-[#F3EDE4] focus:ring-0 [&:not(.collapsed)]:bg-[#FAF7F2] [&:not(.collapsed)]:text-[#1E1A18]">What is the Ingredient Checker?</AccordionTitle>
    <AccordionContent>
      The Ingredient Checker helps you explore cosmetic ingredients, understand their uses and learn about potential concerns.
    </AccordionContent>
  </AccordionPanel>

  <AccordionPanel>
    <AccordionTitle className="text-[#1E1A18] bg-[#FAF7F2] hover:bg-[#F3EDE4] focus:ring-0 [&:not(.collapsed)]:bg-[#FAF7F2] [&:not(.collapsed)]:text-[#1E1A18]">Can I track product expiry dates?</AccordionTitle>
    <AccordionContent>
      Yes! You can keep track of your beauty products' expiry dates through your collection and calendar.
    </AccordionContent>
  </AccordionPanel>

  <AccordionPanel>
    <AccordionTitle className="text-[#1E1A18] bg-[#FAF7F2] hover:bg-[#F3EDE4] focus:ring-0 [&:not(.collapsed)]:bg-[#FAF7F2] [&:not(.collapsed)]:text-[#1E1A18]">Can I generate reports?</AccordionTitle>
    <AccordionContent>
      Yes! ESSENZA allows you to generate a PDF report of your beauty collection and usage information.
    </AccordionContent>
  </AccordionPanel>
</Accordion>

  </div>
</section>
    </>
  )
}
