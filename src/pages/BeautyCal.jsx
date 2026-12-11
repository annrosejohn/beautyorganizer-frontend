import React, { useEffect, useState } from 'react'
import { StandaloneMonthView } from '@mui/x-scheduler/month-view';
import { useParams } from 'react-router-dom';
import { getBeautyProductsAPI } from '../services/apiServices';


export default function BeautyCal() {

      const [events, setEvents] = useState([])
  const { userId } = useParams()
  const [products, setProducts] = useState([])

  const getNextDate = (date) => {
    if (!date) return null

    const nextDate = new Date(date)

    if (isNaN(nextDate.getTime())) return null

    nextDate.setDate(nextDate.getDate() + 1)

    return nextDate.toISOString().split('T')[0]
  }

  const fetchProducts = async () => {
    try {
      const response = await getBeautyProductsAPI()

      setProducts(response.data.filter(item => item.userId === userId))
      const beautyEvents = response.data
  .filter(item => item.userId === userId)
  .flatMap(item => [
    ...(item.purchaseDate ? [{
      id: `${item.id}-purchase`,
      title: `${item.productName} - Purchased`,
      start: item.purchaseDate,
      end: getNextDate(item.purchaseDate),
      allDay: true
    }] : []),

    ...(item.expiryDate ? [{
      id: `${item.id}-warranty`,
      title: `${item.productName} - Product Expiry`,
      start: item.expiryDate,
      end: getNextDate(item.expiryDate),
      allDay: true
    }] : [])
  ])

setEvents(beautyEvents)
    }
    catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [userId])



  return (
     <div className="min-h-screen bg-[#FAF7F2] px-6 md:px-10 py-12">
          <div className="mb-10">
            <h1 className="text-4xl md:text-5xl font-serif text-[#1E1A18]" data-aos="zoom-in-right" data-aos-duration="600" >
              Calender
            </h1>
            <p className="text-sm text-[#6E655F] mt-3" data-aos="zoom-in-right" data-aos-duration="1200" >
              Track your beauty product purchases and expiry dates.
            </p>
          </div>
    
          <div style={{ height: '500px', width: '100%' }}>
            <StandaloneMonthView
              events={events}
              onEventsChange={setEvents}
            />
          </div>
        </div>
  )
}
