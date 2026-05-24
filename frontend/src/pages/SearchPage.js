import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import SummaryApi from '../common';
import VerticalCard from '../components/VerticalCard';

const SearchPage = () => {

    const query = useLocation()
    const [data,setData] = useState([])
    const [loading,setLoading] = useState(false)



    console.log("query",query.search)

    const fetchProduct = async() =>{

      setLoading(true)
      const response = await fetch(SummaryApi.searchProducts.url+query.search)
      const responseData = await response.json()
      setLoading(false)

      setData(responseData.data)

 
    }

    useEffect(()=>{
     fetchProduct()
    },[query])

  return (
    <div className='container mx-auto p-4'>
      {
        loading && (
          <p className='text-lg text-center text-violet-600 font-serif'>Loading ......</p>
        )
      }
      <p className='text-lg font-semibold my-3'>Search Results : {data.length}</p>
      {
        data.length === 0 && !loading && (
          <p className='bg-white text-lg p-4 text-center'>No data found .....</p>
        )
      }

      {
        data.length !== 0 && !loading && (
         
              <VerticalCard loading={loading} data={data}/>
            
          
        )
      }

    </div>
  )
}

export default SearchPage