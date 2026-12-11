import React, { useEffect, useState } from 'react'
import banner from '../assets/accessorybanner.jpg'
import { Box, Typography } from '@mui/material'
import { Button } from '@mui/material'
import Modal from '@mui/material/Modal';
import WardrobeInput from './WardrobeInput';
import { Link, useParams } from 'react-router-dom';
import { deleteAccessoriesAPI, getAccessoriesAPI, updateAccessoriesAPI } from '../services/apiServices';
import AddIcon from '@mui/icons-material/Add';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import EventNoteIcon from '@mui/icons-material/EventNote';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AssessmentIcon from '@mui/icons-material/Assessment';
import shelf from '../assets/drawer.png'
import FavoriteIcon from '@mui/icons-material/Favorite';
import StarBorderIcon from '@mui/icons-material/StarBorder'
import StarIcon from '@mui/icons-material/Star'
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Pagination } from "flowbite-react";
import WardrobeView from './WardrobeView';


export default function Wardrobe() {

  const [selectedCategory, setSelectedCategory] = useState("")

  const [searchTerm, setSearchTerm] = useState("")

  const [viewProduct, setViewProduct] = useState(null)

  const [selectedProduct, setSelectedProduct] = useState(null)

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [currentPage, setCurrentPage] = useState(1);
  const onPageChange = (page) => setCurrentPage(page);

  const [products, setProducts] = useState([])

  const brands = [...new Set(products.map(product => product.brandName))]
  const [selectedBrand, setSelectedBrand] = useState("")

  const [selectedExpiry, setSelectedExpiry] = useState("")

  const getExpiryDays = (warrantyDate) => {
    const [year, month, day] = warrantyDate.split('-')
    const expiry = new Date(year, month - 1, day)

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return Math.ceil((expiry - today) / (1000 * 60 * 60 * 24))
  }

  const filteredProducts = products.filter((product) =>
    (
      product.accessoryName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brandName.toLowerCase().includes(searchTerm.toLowerCase())
    )
    &&
    (
      !selectedCategory ||
      product.category.toLowerCase() === selectedCategory.toLowerCase()
    )
    &&
    (
      !selectedBrand ||
      product.brandName === selectedBrand
    ) &&
    (
      !selectedExpiry ||
      (selectedExpiry === "valid" && getExpiryDays(product.expiryDate) > 30) ||
      (selectedExpiry === "expiring" && getExpiryDays(product.expiryDate) >= 0 && getExpiryDays(product.expiryDate) <= 30) ||
      (selectedExpiry === "expired" && getExpiryDays(product.expiryDate) < 0)
    )
  )


  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * 12,
    currentPage * 12
  )

  const { userId } = useParams()
  console.log(userId);

  const fetchAccessories = async () => {
    try {
      const result = await getAccessoriesAPI()
      const userProducts = result.data.filter(product => product.userId === userId)
      setProducts(userProducts)
    }
    catch (err) {
      console.log(err);

    }
  }

  useEffect(() => {
    fetchAccessories()
  }, [userId])


  const productPositions = [
    // First shelf
    { bottom: '65%', left: '6%', width: '12%', height: '25%', textTop: '36%', textLeft: '5%' },
    { bottom: '65%', left: '21%', width: '12%', height: '25%', textTop: '36%', textLeft: '20%' },
    { bottom: '65%', left: '37%', width: '12%', height: '25%', textTop: '36%', textLeft: '36%' },
    { bottom: '65%', left: '51%', width: '12%', height: '25%', textTop: '36%', textLeft: '51%' },
    { bottom: '65%', left: '67%', width: '12%', height: '25%', textTop: '36%', textLeft: '66%' },
    { bottom: '65%', left: '83%', width: '12%', height: '25%', textTop: '36%', textLeft: '81%' },

    // Second shelf
    { bottom: '25%', left: '6%', width: '12%', height: '25%', textTop: '76%', textLeft: '5%' },
    { bottom: '25%', left: '21%', width: '12%', height: '25%', textTop: '76%', textLeft: '20%' },
    { bottom: '25%', left: '36%', width: '12%', height: '25%', textTop: '76%', textLeft: '36%' },
    { bottom: '25%', left: '52%', width: '12%', height: '25%', textTop: '76%', textLeft: '51%' },
    { bottom: '25%', left: '67%', width: '12%', height: '25%', textTop: '76%', textLeft: '66%' },
    { bottom: '25%', left: '83%', width: '12%', height: '25%', textTop: '76%', textLeft: '81%' }
  ]

  const handleDelete = async (id) => {
    try {
      const response = await deleteAccessoriesAPI(id)
      if (response.status == 200) {
        alert("delete successful")
        fetchAccessories()
      }
    }
    catch (err) {
      console.log(err);

    }

  }

  const handleEdit = (product) => {
    setSelectedProduct(product)
    handleOpen()
  }

  const handleView = (product) => {
    setViewProduct(product)
  }


  const handleFavourite = async (product) => {
    const reqBody = {
      ...product,
      isFavourite: !product.isFavourite
    }
    try {
      const response = await updateAccessoriesAPI(product.id, reqBody)
      if (response.status == 200) {
        fetchAccessories()
      }
    }
    catch (err) {
      console.log(err);

    }
  }
  const handleFrequentlyUsed = async (product) => {
    const reqBody = {
      ...product,
      frequentlyUsed: !product.frequentlyUsed
    }
    try {
      const res = await updateAccessoriesAPI(product.id, reqBody)
      if (res.status == 200) {
        fetchAccessories()
      }
    }
    catch (err) {
      console.log(err);

    }
  }

  return (
    <div>
      <Box sx={{ position: 'relative', minHeight: { xs: 440, md: 380 }, display: 'flex', alignItems: 'center', backgroundImage: `url(${banner})`, backgroundSize: 'cover', backgroundPosition: 'top', borderBottom: '1px solid #E6DDD3' }}>
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(250, 247, 242, 0.61) 0%, rgba(250, 247, 242, 0.55) 45%, rgba(250,247,242,0) 75%)' }} />

        <Box sx={{ position: 'relative', zIndex: 2, width: '40%', ml: 8 }}>
          <Typography variant='h2' sx={{ fontFamily: 'Georgia, serif', color: '#1E1A18', lineHeight: 1.12, mt: 3 }} data-aos="zoom-in-right" data-aos-duration="1200" >Your Accessories Collection</Typography>
          <Typography sx={{ color: '#4F4742', mt: 2 }} data-aos="zoom-in" data-aos-duration="1200" >Organize your Accessories, track your products and care for yourself.</Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 3 }}>
            <Button
              variant="contained" sx={{
                backgroundColor: '#1E1A18', color: '#FAF7F2', borderRadius: '999px', textTransform: 'none', letterSpacing: '0.09em', p: 1.5, '&:hover': {
                  backgroundColor: 'transparent', color: '#1E1A18', border: '1px solid #1E1A18'
                }
              }} onClick={handleOpen} data-aos="zoom-in" data-aos-duration="500" ><AddIcon /> &nbsp; Add Accessories</Button>
            <Modal
              open={open}
              onClose={handleClose}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '90%', maxWidth: '1100px', maxHeight: '90vh', overflowY: 'auto', bgcolor: '#FFFEFC', borderRadius: '16px', boxShadow: 24, p: 3, outline: 'none' }}>

                <WardrobeInput handleClose={handleClose} userId={userId} fetchAccessories={fetchAccessories} selectedProduct={selectedProduct} />



              </Box>
            </Modal>
            <Modal
              open={Boolean(viewProduct)}
              onClose={() => setViewProduct(null)}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '90%', maxWidth: '1100px', maxHeight: '90vh', overflowY: 'auto', bgcolor: '#FFFEFC', borderRadius: '16px', boxShadow: 24, p: 3, outline: 'none' }}>

                <WardrobeView viewProduct={viewProduct} />



              </Box>
            </Modal>
          </Box>
        </Box>
      </Box>

      {/* cards  */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 px-6 md:px-10 py-10">
        <Link to={`/wardrobefavourites/${userId}`} className='bg-[#F3EDE4] border border-[#E6DDD3] hover:border-[#C9B9AD] rounded-2xl' data-aos="fade-right"
          data-aos-anchor="#example-anchor"
          data-aos-offset="500"
          data-aos-duration="500">
          <div className="group bg-[#F3EDE4] border border-[#E6DDD3] rounded-2xl p-6 min-h-44 flex flex-col justify-between " >
            <FavoriteBorderIcon className="text-[#A46C80] text-3xl" />
            <div>
              <h3 className="text-xl font-serif text-[#1E1A18] mb-2">Favourites</h3>
              <p className="text-sm text-[#6E655F] leading-relaxed">Your most-loved accessories, all in one place.</p>
            </div>
            <ArrowRightAltIcon className="text-[#1E1A18]" />
          </div>
        </Link>
        <Link  to={`/wardrobecal/${userId}`} className='bg-[#F3EDE4] border border-[#E6DDD3] hover:border-[#C9B9AD] rounded-2xl' data-aos="fade-right"
          data-aos-anchor="#example-anchor"
          data-aos-offset="500"
          data-aos-duration="700">
          <div className="group bg-[#F3EDE4] border border-[#E6DDD3] rounded-2xl p-6 min-h-44 flex flex-col justify-between">
            <EventNoteIcon className="text-[#A46C80] text-3xl" />
            <div>
              <h3 className="text-xl font-serif text-[#1E1A18] mb-2">Calendar</h3>
              <p className="text-sm text-[#6E655F] leading-relaxed">Keep track of accessories warranty and purchase date.</p>
            </div>
            <ArrowRightAltIcon className="text-[#1E1A18]" />
          </div>
        </Link>
        <div className="group bg-[#F3EDE4] border border-[#E6DDD3] rounded-2xl p-6 min-h-44 flex flex-col justify-between" data-aos="fade-right"
          data-aos-anchor="#example-anchor"
          data-aos-offset="500"
          data-aos-duration="800">
          <AccessTimeIcon className="text-[#A46C80] text-3xl" />
          <Link to={`/wardrobefrequently-used/${userId}`} className="no-underline"  >
            <div>
              <h3 className="text-xl font-serif text-[#1E1A18] mb-2">Frequently used</h3>
              <p className="text-sm text-[#6E655F] leading-relaxed">Check accessories that you are frequently using</p>
            </div>
          </Link>
          <ArrowRightAltIcon className="text-[#1E1A18]" />
        </div>
        <div className="group bg-[#F3EDE4] border border-[#E6DDD3] rounded-2xl p-6 min-h-44 flex flex-col justify-between" data-aos="fade-right"
          data-aos-anchor="#example-anchor"
          data-aos-offset="500"
          data-aos-duration="1000">
          <AssessmentIcon className="text-[#A46C80] text-3xl" />
          <Link to={`/wardrobereport/${userId}`} className="no-underline" >
            <div>
              <h3 className="text-xl font-serif text-[#1E1A18] mb-2">Reports & Export</h3>
              <p className="text-sm text-[#6E655F] leading-relaxed">View your collection insights and export accessories details.</p>
            </div>
          </Link>
          <ArrowRightAltIcon className="text-[#1E1A18]" />
        </div>

      </div>

      {/* search  */}

      <div className="px-6 md:px-10 pb-8">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <input
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            }}
            type="text"
            placeholder="Search products, brands..."
            className="w-full lg:flex-1 px-5 py-3 bg-white border border-[#E6DDD3] rounded-xl text-sm text-[#1E1A18] placeholder:text-[#A49A91] focus:outline-none"
          />

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <select value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value)
                setCurrentPage(1)
              }} className="w-full sm:w-40 px-4 py-3 bg-white border border-[#E6DDD3] rounded-xl text-sm text-[#6E655F] focus:outline-none">
              <option value="">All Categories</option>
              <option value="watches">Watches</option>
              <option value="glasses">Glasses</option>
              <option value="bags">Bags</option>
              <option value="jewellery">Jewellery</option>
              <option value="cap">Cap</option>
            </select>

            <select value={selectedBrand}
              onChange={(e) => {
                setSelectedBrand(e.target.value)
                setCurrentPage(1)
              }} className="w-full sm:w-40 px-4 py-3 bg-white border border-[#E6DDD3] rounded-xl text-sm text-[#6E655F] focus:outline-none ">
              <option value="">All Brands</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>

            <select value={selectedExpiry}
              onChange={(e) => {
                setSelectedExpiry(e.target.value)
                setCurrentPage(1)
              }} className="w-full sm:w-40 px-4 py-3 bg-white border border-[#E6DDD3] rounded-xl text-sm text-[#6E655F] focus:outline-none">
              <option value="">Warranty Status</option>
              <option value="valid">Not Expired</option>
              <option value="expiring">Expiring Soon</option>
              <option value="expired">Expired</option>
            </select>
          </div>
        </div>
      </div>

      {/* My Collection */}
      <div className="px-6 md:px-10 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif text-[#1E1A18]">My Collection</h2>
            <p className="text-sm text-[#8A8078] mt-2">Your personal beauty essentials, beautifully organised.</p>
          </div>
          <p className="text-sm text-[#8A8078]">{filteredProducts.length}</p>
        </div>
      </div>

      {/* Wooden Display Cabinet */}
      <div className="relative w-full p-5">
        <img src={shelf} alt="Beauty collection cabinet" className="w-full h-auto block" />
        {visibleProducts.map((product) => {
          const position = productPositions[visibleProducts.indexOf(product)]

          return (
            <div key={product.id}>
              <img
                src={product.image}
                alt={product.accessoryName}
                className="absolute object-contain"
                style={{ bottom: position.bottom, left: position.left, width: position.width, height: position.height }}
              />

              <div
                className="absolute text-center w-[13%]"
                style={{ top: position.textTop, left: position.textLeft }}
              >
                <p className="text-lg font-serif font-bold">{product.accessoryName}</p>
                <p>{product.brandName} · ₹{product.price}</p>
                <p>Warranty: {product.warrantyDate}</p>

                <div className="flex justify-center gap-3">
                  <VisibilityIcon sx={{ fontSize: 21 }} onClick={() => handleView(product)} />
                  {product.isFavourite ? (
                    <FavoriteIcon
                      sx={{ fontSize: 22, color: '#C04470', cursor: 'pointer' }}
                      onClick={() => handleFavourite(product)}
                    />
                  ) : (
                    <FavoriteBorderIcon
                      sx={{ fontSize: 22, color: '#C04470', cursor: 'pointer' }}
                      onClick={() => handleFavourite(product)}
                    />
                  )}
                  <EditIcon sx={{ fontSize: 21 }} onClick={() => handleEdit(product)} />
                  <DeleteIcon sx={{ fontSize: 21, color: '#C04470' }} onClick={() => handleDelete(product.id)} />

                  {product.frequentlyUsed ? (
                    <StarIcon
                      sx={{ fontSize: 22, color: '#D6A84B', cursor: 'pointer' }}
                      onClick={() => handleFrequentlyUsed(product)}
                    />
                  ) : (
                    <StarBorderIcon
                      sx={{ fontSize: 22, color: '#D6A84B', cursor: 'pointer' }}
                      onClick={() => handleFrequentlyUsed(product)}
                    />
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Pagination */}
      <div className="flex overflow-x-auto sm:justify-center">
        <Pagination currentPage={currentPage} totalPages={Math.ceil(filteredProducts.length / 12) || 1} onPageChange={onPageChange} showIcons />
      </div>
    </div>
  )
}
