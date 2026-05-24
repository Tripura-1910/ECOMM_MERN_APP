import './App.css';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './components/header';
import Footer from './components/footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect, useState } from 'react';
import SummaryApi from './common';
import Context from './context';
import { useDispatch, useSelector } from 'react-redux';
import { setUserDetails } from './store/userSlice';
import AIChatbot from './components/ChatBot';

function App() {

  const dispatch = useDispatch()
  const location = useLocation()
  const [cartProductCount,setCartProductCount] = useState(0)
  const [orderProductCount,setOrderProductCount] = useState(0)
  const user = useSelector((state) => state?.user?.user)

  // 🔹 Detect admin routes
  const isAdminRoute = location.pathname.startsWith("/admin")
  const isDeliveryRoute = location.pathname.startsWith("/delivery")
  const isSellerRoute = location.pathname.startsWith("/seller")

  const fetchUserDetails = async () => {
    const dataResponse = await fetch(SummaryApi.currentUser.url, {
      method: SummaryApi.currentUser.method,
      credentials: 'include'
    })

    const dataApi = await dataResponse.json()

    if (dataApi.success) {
      dispatch(setUserDetails(dataApi.data))
    }

    
  }

  const fetchUserOrderCount = async()=>{
    const responseData = await fetch(SummaryApi.getUserOrderCount.url,{
      method : SummaryApi.getUserOrderCount.method,
      credentials : 'include'
    })

    const dataApi = await responseData.json()

    console.log("count orders",dataApi)

    setOrderProductCount(dataApi?.data?.totalOrders)
  }

  const fetchUserAddToCart = async()=>{
    const responseData = await fetch(SummaryApi.getCartProductCount.url,{
      method : SummaryApi.getCartProductCount.method,
      credentials : 'include'
    })

    const dataApi = await responseData.json()

    
    setCartProductCount(dataApi?.data?.count)

  }

  useEffect(() => {
    /* User details */
    fetchUserDetails()
    
    fetchUserAddToCart()
    fetchUserOrderCount()
  }, [])

  return (
    <>
      <Context.Provider value={{
        fetchUserDetails, // user details fetch
        cartProductCount, // current user cart count
        fetchUserAddToCart,
        fetchUserOrderCount,
        orderProductCount
      }}>

        <ToastContainer 
        position='top-center'
        />

        {/* Hide Header for Admin Routes */}
        {!isAdminRoute && !isSellerRoute && !isDeliveryRoute && <Header />}

        <main className='min-h-[calc(100vh-120px)] pt-5'>
          <Outlet />
         
        </main>

        {/* Hide Footer for Admin Routes */}
         {!isAdminRoute && !isSellerRoute && !isDeliveryRoute && <Footer />}

         { user?.role === "USER"  && (
          <AIChatbot/>
         )
          
          }

        

      </Context.Provider>
    </>
  );
}

export default App;
