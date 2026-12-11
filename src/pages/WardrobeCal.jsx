import React, { useEffect, useState } from 'react'
import { StandaloneMonthView } from '@mui/x-scheduler/month-view';
import { useParams } from 'react-router-dom';
import { getAccessoriesAPI } from '../services/apiServices';




export default function WardrobeCal() {
  const [events, setEvents] = useState([])
  const { userId } = useParams()
  const [accessories, setAccessories] = useState([])

  const getNextDate = (date) => {
    if (!date) return null

    const nextDate = new Date(date)

    if (isNaN(nextDate.getTime())) return null

    nextDate.setDate(nextDate.getDate() + 1)

    return nextDate.toISOString().split('T')[0]
  }

  const fetchAccessories = async () => {
    try {
      const response = await getAccessoriesAPI()

      setAccessories(response.data.filter(item => item.userId === userId))
      const accessoryEvents = response.data
  .filter(item => item.userId === userId)
  .flatMap(item => [
    ...(item.purchaseDate ? [{
      id: `${item.id}-purchase`,
      title: `${item.accessoryName} - Purchased`,
      start: item.purchaseDate,
      end: getNextDate(item.purchaseDate),
      allDay: true
    }] : []),

    ...(item.warrantyDate ? [{
      id: `${item.id}-warranty`,
      title: `${item.accessoryName} - Warranty Expiry`,
      start: item.warrantyDate,
      end: getNextDate(item.warrantyDate),
      allDay: true
    }] : [])
  ])

setEvents(accessoryEvents)
    }
    catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchAccessories()
  }, [userId])



  return (
    <div className="min-h-screen bg-[#FAF7F2] px-6 md:px-10 py-12">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-serif text-[#1E1A18]" data-aos="zoom-in-right" data-aos-duration="600" >
          Calender
        </h1>
        <p className="text-sm text-[#6E655F] mt-3" data-aos="zoom-in-right" data-aos-duration="1200" >
          Track and manage your warranty deadlines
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
