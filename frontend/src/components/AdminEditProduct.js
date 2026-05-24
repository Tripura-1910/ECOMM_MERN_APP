import React, { useEffect, useState } from 'react'
import uploadImage from '../helpers/uploadImage'
import SummaryApi from '../common'
import { toast } from 'react-toastify'
import { CgClose } from 'react-icons/cg';
import { MdDelete } from "react-icons/md";
import DisplayImage from './DisplayImage';
import { FaCloudUploadAlt } from "react-icons/fa";
import productCategory from '../helpers/productCategories';

const AdminEditProduct = (
    {
     onClose,
     productData,
     fetchData
    }
) => {

  const [data, setData] = useState({
    ...productData,
    productName: productData?.productName,
    brandName: productData?.brandName,
    categoryName: productData?.categoryName,
    productImage: productData?.productImage,
    description: productData?.description,
    price: productData?.price,
    quantity: productData?.quantity,
    sellingPrice: productData?.sellingPrice,
  })

   const [openFullScreenImage,setOpenFullScreenImage] = useState(false)

   const [fullScreenImage,setFullScreenImage] = useState("")

  // ✅ FIX — controlled inputs
  const handleOnChange = (e) => {
    const { name, value } = e.target

    setData((preve) => ({
      ...preve,
      [name]: value
    }))
  }

  // ✅ FIX — safe upload + render update
  const handleUploadProduct = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const uploadImageCloudinary = await uploadImage(file)

    setData((prev) => ({
      ...prev,
      productImage: [
        ...prev.productImage,
        uploadImageCloudinary.url || uploadImageCloudinary.secure_url
      ]
    }))
  }

  const handleDeleteProductImage = async(index) => {
   
    console.log("image index", index)
    const newProductImage = [...data.productImage]
    newProductImage.splice(index,1) 

    setData((preve)=>{
      return {
        ...preve,
        productImage : [...newProductImage]
      }
    })

  }

  const handleSubmit = async(e) => {
    e.preventDefault()

    const response = await fetch(SummaryApi.updateProduct.url, {
      method : SummaryApi.updateProduct.method,
      credentials : 'include',
      headers : {
         "content-type" : "application/json"
      },
      body : JSON.stringify(data)
    })

    const responseData = await response.json()
    
    if(responseData.success) {
      toast.success(responseData?.message)
      onClose()
      fetchData()
    }

     if(responseData.error) {
      toast.error(responseData?.message)
    }
  }

     const [categoryList, setCategoryList] = useState([]);


  const fetchCategories = async () => {
  const response = await fetch(SummaryApi.fetchCategory.url);
  const dataResponse = await response.json();

  if (dataResponse.success) {
    setCategoryList(dataResponse.data);
  }

  console.log("category", dataResponse)
}

  useEffect(() => {
  fetchCategories();
}, []);
    
  return (
  <div className='fixed w-full h-full bg-slate-200 top-0 left-0 right-0 bottom-0 flex justify-center items-center bg-opacity-35'>

      <div className='bg-white p-4 rounded w-full max-w-2xl max-h-[80%] flex flex-col'>

        {/* Header */}
        <div className='flex justify-between items-center py-2 pb-5'>
          <h2 className='font-bold text-lg'>Edit Products</h2>
          <div
            className='w-fit ml-auto text-2xl hover:text-red-600 cursor-pointer'
            onClick={onClose}
          >
            <CgClose />
          </div>
        </div>

        {/* ✅ SCROLL AREA FIXED */}
        <form className='grid gap-3 overflow-y-auto pr-2' onSubmit={handleSubmit}>

          <label htmlFor='productName'>Product Name :</label>
          <input
            type='text'
            id='productName'
            name='productName'
            placeholder='Enter product name'
            value={data.productName}
            onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded'
            required
          />

          <label htmlFor='brandName' className='mt-3'>Brand Name :</label>
          <input
            type='text'
            id='brandName'
            name='brandName'
            placeholder='Enter brand name'
            value={data.brandName}
            onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded'
            required
          />

          {/* ✅ category render fix */}
           <label htmlFor='categoryName' className='mt-3'>Category Name :</label>
          <select
  name='categoryName'
  value={data.categoryName}
  onChange={handleOnChange}
  className='p-2 bg-slate-100 border rounded'
  required
>
  <option value="">Select Category</option>

  {categoryList.map((cat) => (
    <option value={cat.categoryName} key={cat._id}>
      {cat.categoryName}
    </option>
  ))}
</select>

          {/* Upload Image */}
          <label className='mt-3'>Product Image :</label>

          <label htmlFor='uploadImageInput'>
            <div className='p-2 bg-slate-100 border rounded h-32 w-full flex justify-center items-center cursor-pointer'>
              <div className='text-slate-500 flex justify-center items-center flex-col gap-2'>
                <span className='text-4xl'><FaCloudUploadAlt /></span>
                <p className='text-sm'>Upload Product Image</p>
                <input
                  type='file'
                  id='uploadImageInput'
                  className='hidden'
                  onChange={handleUploadProduct}
                />
              </div>
            </div>
          </label>

          {/* Image Preview */}
          <div className='flex items-center gap-2'>
            {
              data.productImage.length > 0 ? (
                data.productImage.map((el, index) => (
               <div className='relative group'>
                

                   <img
                    src={el}
                    alt={el}
                    width={80}
                    height={80}
                    className='bg-slate-100 border rounded cursor-pointer'
                    required
                    onClick={()=>{
                      setOpenFullScreenImage(true)
                      setFullScreenImage(el)
                    }
                    } />
                  <div className='absolute bottom-0 right-0 p-1 text-white bg-red-600 rounded-full hidden group-hover:block' onClick={()=>handleDeleteProductImage(index)}>
                   <MdDelete />

                  </div>
                  
                </div>
                ))
              ) : (
                <p className='text-red-500 text-xs'>
                  *Please Upload Product Image
                </p>
              )
            }
          </div>


          <label htmlFor='price' className='mt-3'>Price :</label>
           <input
            type='number'
            id='price'
            name='price'
            placeholder='Enter price'
            value={data.price}
            onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded'
            required
          />

           <label htmlFor='sellingPrice' className='mt-3'>Selling Price :</label>
           <input
            type='number'
            id='sellingPrice'
            name='sellingPrice'
            placeholder='Enter selling price'
            value={data.sellingPrice}
            onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded'
            required
          />

          <label htmlFor='quantity' className='mt-3'>Quantity :</label>
           <input
            type='number'
            id='quantity'
            name='quantity'
            placeholder='Enter stock quantity'
            value={data.quantity}
            onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded'
            required
          />

          <label htmlFor='description' className='mt-3'>Description :</label>
          <textarea 
          className='h-28 bg-slate-100 border resize-none p-2' 
          rows={3} 
          placeholder='Enter product description' 
          onChange={handleOnChange}
          name='description'
           value={data.description}
          required
           >

          </textarea>

          {/* ✅ BUTTON NOW ALWAYS VISIBLE */}
          <button
            type='submit'
            className='mb-10 bg-red-600 text-white py-2 px-3 rounded hover:bg-red-700 transition'
          >
            Update Product
          </button>

        </form>
      </div>



     {
      openFullScreenImage && (
         <DisplayImage onClose={() =>setOpenFullScreenImage(false)} imgUrl={fullScreenImage}/>
      )
     }
      
     

    </div>
  )
}

export default AdminEditProduct