
import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getAccessoriesAPI } from '../services/apiServices'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export default function WardrobeExport() {
   const { userId } = useParams()
  const [products, setProducts] = useState([])

  const fetchProducts = async () => {
    try{
    const result = await getAccessoriesAPI()
    const userProducts = result.data.filter(product => product.userId === userId)
    setProducts(userProducts)
  }
  catch(err){
    console.log(err);
    
  }
  }
  useEffect(() => {
    fetchProducts()
  }, [userId])

  const downloadPDF = async () => {
  const element = document.getElementById('pdf')

  const canvas = await html2canvas(element, { scale: 3 })

  const imageURL = canvas.toDataURL('image/png')

  const pdf = new jsPDF('p', 'mm', 'a4')

  const pdfWidth = pdf.internal.pageSize.getWidth()
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width

  pdf.addImage(imageURL, 'PNG', 0, 0, pdfWidth, pdfHeight)

  pdf.save('ESSENZA_Beauty_Report.pdf')
}

  // Summary calculations
  const totalProducts = products.length

  const totalCategories = new Set(
    products.map(product => product.category || 'Uncategorized')
  ).size

  const totalFavourites = products.filter(
    product => product.isFavourite
  ).length

  const totalFrequentlyUsed = products.filter(
    product => product.frequentlyUsed
  ).length

  // Category chart data
  const categoryStats = products.reduce((acc, product) => {
    const category = product.category || 'Uncategorized'
    acc[category] = (acc[category] || 0) + 1
    return acc
  }, {})

  const categoryChartData = Object.entries(categoryStats).map(
    ([category, count]) => ({
      category,
      count
    })
  )

  // Usage pie chart data
  const usageChartData = [
    {
      name: 'Favourite Products',
      value: totalFavourites
    },
    {
      name: 'Frequently Used',
      value: totalFrequentlyUsed
    }
  ]

  const COLORS = ['#A46C80', '#8A7161']


  return (
    <div className="min-h-screen bg-[#FAF7F2] px-6 md:px-12 py-10">
           <div id="pdf" className="min-h-screen bg-[#FAF7F2] px-6 md:px-12 py-10">
   
         <div className="mb-10">
         
   
           <h1 className="text-4xl font-serif text-[#1E1A18] mb-3" data-aos="zoom-in-right" data-aos-duration="600" >
             Your Collection Insights
           </h1>
   
           <p className="text-[#6E655F]" data-aos="zoom-in-right" data-aos-duration="1200" >
             A closer look at your beauty collection and usage habits.
           </p>
         </div>
   
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
   
           <div className="bg-[#F3EDE4] border border-[#E6DDD3] rounded-2xl p-6">
             <p className="text-sm text-[#6E655F] mb-3">
               Total Products
             </p>
             <h2 className="text-3xl font-serif text-[#1E1A18]">
               {totalProducts}
             </h2>
             <p className="text-sm text-[#8A8078] mt-2">
               Products in your collection
             </p>
           </div>
   
           <div className="bg-[#F3EDE4] border border-[#E6DDD3] rounded-2xl p-6">
             <p className="text-sm text-[#6E655F] mb-3">
               Total Categories
             </p>
             <h2 className="text-3xl font-serif text-[#1E1A18]">
               {totalCategories}
             </h2>
             <p className="text-sm text-[#8A8078] mt-2">
               Categories in your collection
             </p>
           </div>
   
           <div className="bg-[#F3EDE4] border border-[#E6DDD3] rounded-2xl p-6">
             <p className="text-sm text-[#6E655F] mb-3">
               Favourite Products
             </p>
             <h2 className="text-3xl font-serif text-[#1E1A18]">
               {totalFavourites}
             </h2>
             <p className="text-sm text-[#8A8078] mt-2">
               Your favourite beauty products
             </p>
           </div>
   
          
           <div className="bg-[#F3EDE4] border border-[#E6DDD3] rounded-2xl p-6">
             <p className="text-sm text-[#6E655F] mb-3">
               Frequently Used
             </p>
             <h2 className="text-3xl font-serif text-[#1E1A18]">
               {totalFrequentlyUsed}
             </h2>
             <p className="text-sm text-[#8A8078] mt-2">
               Products you use regularly
             </p>
           </div>
   
         </div>
   
         {/* Chart*/}
         <div className="mb-10">
   
           <h2 className="text-2xl font-serif text-[#1E1A18] mb-2">
             Collection & Usage Statistics
           </h2>
   
           <p className="text-sm text-[#6E655F] mb-6">
             Visual insights into your product categories and usage.
           </p>
   
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
   
             {/* Pie Chart */}
             <div className="bg-white border border-[#E6DDD3] rounded-2xl p-6">
               <h3 className="text-lg font-serif text-[#1E1A18] mb-4">
                 Usage Distribution
               </h3>
   
               {totalFavourites === 0 && totalFrequentlyUsed === 0 ? (
                 <div className="h-72 flex items-center justify-center text-sm text-[#8A8078]">
                   No usage data available yet.
                 </div>
               ) : (
                 <div className="h-72">
                   <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                       <Pie
                         data={usageChartData}
                         dataKey="value"
                         nameKey="name"
                         cx="50%"
                         cy="50%"
                         outerRadius={95}
                         label
                       >
                         {usageChartData.map((entry, index) => (
                           <Cell
                             key={entry.name}
                             fill={COLORS[index % COLORS.length]}
                           />
                         ))}
                       </Pie>
   
                       <Tooltip />
                       <Legend />
                     </PieChart>
                   </ResponsiveContainer>
                 </div>
               )}
             </div>
   
             {/* Bar Chart*/}
             <div className="bg-white border border-[#E6DDD3] rounded-2xl p-6">
               <h3 className="text-lg font-serif text-[#1E1A18] mb-4">
                 Category Distribution
               </h3>
   
               {categoryChartData.length === 0 ? (
                 <div className="h-72 flex items-center justify-center text-sm text-[#8A8078]">
                   No category data available yet.
                 </div>
               ) : (
                 <div className="h-72">
                   <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={categoryChartData}>
                       <CartesianGrid
                         strokeDasharray="3 3"
                         stroke="#E6DDD3"
                       />
                       <XAxis dataKey="category" />
                       <YAxis allowDecimals={false} />
                       <Tooltip />
                       <Bar
                         dataKey="count"
                         fill="#8A7161"
                         radius={[6, 6, 0, 0]}
                       />
                     </BarChart>
                   </ResponsiveContainer>
                 </div>
               )}
             </div>
   
           </div>
         </div>
   </div>
       
         <div className="mb-10">
   
           <h2 className="text-2xl font-serif text-[#1E1A18] mb-2">
             Export Your Report
           </h2>
   
           <p className="text-sm text-[#6E655F] mb-6">
             Download your product collection and usage reports together in one PDF.
           </p>
   
           <div className="bg-[#F3EDE4] border border-[#E6DDD3] rounded-2xl p-6">
   
             <div className="flex items-center gap-3 mb-5">
               <span className="text-3xl text-[#8A7161]">📄</span>
   
               <h3 className="text-xl font-serif text-[#1E1A18]">
                 Accessories Collection Report
               </h3>
             </div>
   
             <div className="space-y-4 mb-6">
   
               <div>
                 <h4 className="font-semibold text-[#1E1A18] mb-1" >
                   1. Product Collection Report
                 </h4>
                 <p className="text-sm text-[#6E655F]">
                   Product names, brands, categories, prices, purchase dates and expiry dates.
                 </p>
               </div>
   
               <div>
                 <h4 className="font-semibold text-[#1E1A18] mb-1">
                   2. Usage Report
                 </h4>
                 <p className="text-sm text-[#6E655F]">
                   Favourite and frequently used products from your collection.
                 </p>
               </div>
   
             </div>
   
             <button
     onClick={downloadPDF}
     className="bg-[#1E1A18] text-white px-5 py-2.5 rounded-lg hover:bg-[#51413D] transition"
   >
     Export PDF
   </button>
   
           </div>
         </div>
   
       </div>
  )
}
