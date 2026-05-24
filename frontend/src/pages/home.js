import React, { useEffect, useState } from 'react'
import CategoryList from '../components/CategoryList'
import BannerProducts from '../components/BannerProducts'
import HorizontalCardProduct from '../components/HorizontalCardProduct'
import VerticalCardProduct from '../components/VerticalCardProduct'
import LatestProducts from '../components/latestProductVerticalCard'
import RecommendedProducts from '../components/RecommendedProducts'
import { useSelector } from 'react-redux'
import SummaryApi from '../common'
import AIChatbot from '../components/ChatBot'
import AIRecommendedProducts from '../components/AiProducts'

const Home = () => {

  const user = useSelector((state) => state?.user?.user)

  const [hasRecommendations, setHasRecommendations] = useState(false)

  const checkRecommendations = async () => {

    if (!user?._id) return

    try {

      const response = await fetch(
        SummaryApi.recommendedProducts.url,
        {
          method: SummaryApi.recommendedProducts.method,
          credentials: "include"
        }
      )

      const dataResponse = await response.json()

      if (dataResponse.success && dataResponse.data.length > 0) {
        setHasRecommendations(true)
      }

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (user) {
      checkRecommendations()
    }
  }, [user])

  return (
    <div>

      <CategoryList/>

      <BannerProducts/>

      

    

      <LatestProducts/>

      {/* Show only if user logged in AND recommendations exist */}
      {user && hasRecommendations && (
        
        <RecommendedProducts/>
      )}


       {
      user?._id && (
        <AIRecommendedProducts/>
      )
     }

      <HorizontalCardProduct 
        categoryName={"watches"} 
        heading={"Popular Watches"} 
      />

      <HorizontalCardProduct 
        categoryName={"airpodes"} 
        heading={"Latest Airpods"} 
      />

      <VerticalCardProduct 
        categoryName={"mobiles"} 
        heading={"High-end Mobiles"} 
      />

      <VerticalCardProduct 
        categoryName={"televisions"} 
        heading={"TV's"} 
      />

      <VerticalCardProduct 
        categoryName={"mouse"} 
        heading={"Mouse"} 
      />

      <VerticalCardProduct 
        categoryName={"earphones"} 
        heading={"Earphones"} 
      />

      <VerticalCardProduct 
        categoryName={"camera"} 
        heading={"Camera & Photography"} 
      />

      <VerticalCardProduct 
        categoryName={"tripods"} 
        heading={"Tripods Collection"} 
      />

      <VerticalCardProduct 
        categoryName={"speakers"} 
        heading={"Latest Speakers"} 
      />

      <VerticalCardProduct 
        categoryName={"trimmers"} 
        heading={"Trimmers"} 
      />

      <VerticalCardProduct 
        categoryName={"processor"} 
        heading={"High-end Processors"} 
      />

      <VerticalCardProduct 
        categoryName={"keyboards"} 
        heading={"Keyboards Arena"} 
      />


     
       

    </div>
  )
}

export default Home