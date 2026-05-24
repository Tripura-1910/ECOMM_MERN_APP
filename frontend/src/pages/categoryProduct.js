import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import SummaryApi from '../common';
import VerticalCard from '../components/VerticalCard';

const CategoryProduct = () => {

  const [data,setData] = useState([])
  const [loading,setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const urlSearch = new URLSearchParams(location.search)
  const urlCategoryListinArray = urlSearch.getAll("categoryName")

  const urlCategoryListObject = {}
  urlCategoryListinArray.forEach(el =>{
    urlCategoryListObject[el] = true
  })


  const [categoryList, setCategoryList] = useState([])

  const [selectCategory,setSelectCategory] = useState(urlCategoryListObject)
  const [fliterCategoryList,setFilterCategoryList] = useState([])


  const [sortBy,setSortBy] = useState("")

  console.log("sortBy",sortBy)

  /* ---------------- FETCH PRODUCTS ---------------- */
  const fetchData = async () => {
    setLoading(true)

    const response = await fetch(SummaryApi.filterProduct.url,{
      method : SummaryApi.filterProduct.method,
      headers : {
        "content-type" : "application/json"
      },
      body : JSON.stringify({
        categoryName : fliterCategoryList
      })
    })

    const dataResponse = await response.json()

    setData(dataResponse?.data || [])
    setLoading(false)
  }

  /* ---------------- FETCH CATEGORY LIST ---------------- */
  const fetchCategories = async () => {
    const response = await fetch(SummaryApi.fetchCategory.url);
    const dataResponse = await response.json();

    if (dataResponse.success) {
      setCategoryList(dataResponse.data)
    }
  }

  /* ---------------- HANDLE CHECKBOX ---------------- */
  const handleSelectCategory = (e) => {
    const { value, checked } = e.target

    // ✅ normalize to match MongoDB ("electronics")
    const normalizedValue = value.toLowerCase()

    setSelectCategory((prev) => ({
      ...prev,
      [normalizedValue]: checked
    }))
  }



  /* ---------------- FETCH DATA WHEN FILTER CHANGES ---------------- */
  useEffect(() => {
    fetchData()
  }, [fliterCategoryList])

  /* ---------------- LOAD CATEGORIES ONCE ---------------- */
  useEffect(() => {
    fetchCategories()
  }, [])

    /* ---------------- BUILD FILTER ARRAY ---------------- */
  useEffect(() => {

  const arrayOfCategory = Object.keys(selectCategory)
      .filter(key => selectCategory[key])

    setFilterCategoryList(arrayOfCategory)

    const urlFormat = arrayOfCategory.map((el,index) =>{
      if((arrayOfCategory.length - 1) === index ){
        return `categoryName=${el}`
      }

      return `categoryName=${el}&&`
    })

    navigate("/product-category?"+urlFormat.join(""))
   

  }, [selectCategory])


  /* ---------------- SYNC STATE FROM URL ---------------- */



  const handleOnChangeSortBy = (e)=>{
    const { value } = e.target

    setSortBy(value)

    if(value === 'asc'){
      setData(preve => preve.sort((a,b)=> a.sellingPrice - b.sellingPrice))
    }

    if(value === 'dsc'){
      setData(preve => preve.sort((a,b)=> b.sellingPrice - a.sellingPrice))
    }


  }

  useEffect(()=>{

  },[sortBy])


  /* ---------------- SYNC STATE FROM URL ---------------- */
useEffect(() => {

  const urlSearch = new URLSearchParams(location.search)
  const urlCategoryListinArray = urlSearch.getAll("categoryName")

  const urlCategoryListObject = {}

  urlCategoryListinArray.forEach(el =>{
    urlCategoryListObject[el] = true
  })

  setSelectCategory(urlCategoryListObject)

},[location.search])

  return (
    <div className='container mx-auto p-4'>

      <div className='grid grid-cols-[200px,1fr]'>

        {/* LEFT SIDE */}
        <div className='bg-white p-2 min-h-[calc(100vh-120px)] overflow-y-scroll'>

          {/* SORT */}
          <div>
            <h3 className='text-lg uppercase font-medium text-slate-500 pb-1 border-b border-slate-500'>
              Sort by
            </h3>

            <form className='text-sm flex flex-col gap-2 py-2'>
              <div className='flex items-center gap-3'>
                <input type="radio" name="sortBy" checked={sortBy === 'asc'} value={"asc"} onChange={handleOnChangeSortBy}/>
                <label>Price - Low to High</label>
              </div>

              <div className='flex items-center gap-3'>
                <input type="radio" name="sortBy" checked={sortBy === 'dsc'} value={"dsc"} onChange={handleOnChangeSortBy}/>
                <label>Price - High to Low</label>
              </div>
            </form>
          </div>

          {/* CATEGORY FILTER */}
          <div>
            <h3 className='text-lg uppercase font-medium text-slate-500 pb-1 border-b border-slate-500'>
              Category
            </h3>

            <form className='text-sm flex flex-col gap-2 py-2'>
              {
                categoryList.map((cat,index)=>{

                  const normalizedCategory =
                    cat?.categoryName?.toLowerCase()

                  return(
                    <div key={index} className='flex items-center gap-3'>
                      <input
                        type='checkbox'
                        name='categoryName'
                        checked={selectCategory[normalizedCategory] || false}
                        value={cat?.categoryName}
                        id={cat?.categoryName}
                        onChange={handleSelectCategory}
                      />
                      <label htmlFor={cat.categoryName} className='capitalize'>
                        {cat.categoryName}
                      </label>
                    </div>
                  )
                })
              }
            </form>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className='px-4'>
          <p className='text-lg text-slate-500 font-medium my-2'>Search Results : {data.length}</p>
          <div className='min-h-[calc(100vh-120px)] overflow-y-scroll max-h-[calc(100vh-120px)]'>
            {
            data.length !== 0 && (
               <VerticalCard data={data} loading={loading}/>
            )
          }
          </div>
          
        </div>

      </div>
    </div>
  )
}

export default CategoryProduct