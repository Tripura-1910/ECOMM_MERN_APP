import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import Home from '../pages/home'
import Login from '../pages/login'
import ForgotPassword from '../pages/forgot_password'
import Signup from '../pages/signup'
import AdminPanel from '../pages/admin/AdminPanel'
import UserProfile from '../pages/UserProfile'
import AllUsers from '../pages/admin/AllUsers'
import AllProducts from '../pages/admin/AllProducts'
import CategoryProduct from '../pages/categoryProduct'
import AddCategory from '../pages/admin/AddCategory'
import ProductDetails from '../pages/ProductDetails'
import ProductDetailsTwo from '../pages/productDetailsTwo'
import Cart from '../pages/Cart'
import SearchPage from '../pages/SearchPage'
import OrderConfirmationPage from '../pages/OrderConfirmationPage'
import UserOrders from '../pages/userOrders'
import OrdersManagement from '../pages/admin/OrdersManagement'
import AdminComplaintsReviews from '../pages/admin/complaintReview'
import UserComplaints from '../components/UserComplaints'
import UserReviews from '../components/UserReviewsPosted'
import AdminComplaintManager from '../pages/admin/AllComplaints'
import CardPaymentPage from '../pages/CardPayment'
import UpiPaymentPage from '../pages/UpiPayment'
import DeliveryAgentDash from '../pages/delivery_agent/DeliveryAgentDash'
import SellerDashboard from '../pages/seller/SellerDashboard'
import SellerProducts from '../pages/seller/SellerProducts'
import SellerOrders from '../pages/seller/SellerOrders'
import SellerReviews from '../pages/seller/SellerReviews'
import SellerComplaints from '../pages/seller/SellerComplaints'
import AssignDeliveryAgent from '../pages/admin/AssignDelivery'
import AssignedOrders from '../pages/delivery_agent/AssignedOrders'
import ActiveDeliveries from '../pages/delivery_agent/ActiveDeliveries'
import DeliveryHistory from '../pages/delivery_agent/DeliveryHistory'
import SellerSignUp from '../pages/seller/signUp'
import ApproveSellers from '../pages/admin/ApproveSellers'
import ResetPassword from '../pages/resetPassword'
import WishList from '../components/wishList'
import DeliveryAgentRegister from '../pages/delivery_agent/RegisterAgent'








const router = createBrowserRouter([
    {
        path: '/',
        element: <App/>,
        children: [
            {
                path: "",
                element: <Home/>
            },
            {
                path: "login",
                element: <Login/>
            },
            {
                path: "forgot-password",
                element: <ForgotPassword/>
            },
            {
                path : "reset-password/:token",
                element : <ResetPassword/>
            },
            {
                path : "seller-registration",
                element : <SellerSignUp/>
            },
            {
                        path : "delivery-agent-registration",
                        element : <DeliveryAgentRegister/>
            },
            {
                path: "sign-up",
                element: <Signup/>
            },
            {
                path: "user-profile",
                element: <UserProfile/>
            },
            {
              path: "product-category",
              element : <CategoryProduct/>
            },
            {
                path : "product-details/:id",
                element : <ProductDetails/>
            },
            {
                path : "product-details-two/:id",
                element : <ProductDetailsTwo/>
            },
            {
                path : "user-wishlist",
                element : <WishList />
            },
            {
                path : "user-cart",
                element : <Cart/>
            },
            {
                path : "/search",
                element : <SearchPage/>
            },
            {
                path : "order-confirmation",
                element : <OrderConfirmationPage/>
            },
            {
                path : "user-orders",
                element : <UserOrders/>
            },
            {
                    path : "user-complaints",
                    element : <UserComplaints/>
            },
            {
                path : "user-reviews",
                element : <UserReviews/>
            },
            {
                path : "card-payment",
                element : <CardPaymentPage/>
            },
            {
                path : "upi-payment",
                element : <UpiPaymentPage/>
            },
            {
                path : "delivery-dashboard",
                element : <DeliveryAgentDash/>,
                children : [
                   {
                     path : "delivery-assigned-orders",
                     element : <AssignedOrders/>
                   },
                   {
                        path : "delivery-active-deliveries",
                        element : <ActiveDeliveries/>
                   },
                   {
                        path : "delivery-history",
                        element : <DeliveryHistory/>
                   }
                   
                ]
            },
            {
                path : "seller-dashboard",
                element : <SellerDashboard/>,
                children : [
                    
                    {
                        path : "seller-products",
                        element : <SellerProducts/>
                    },
                    {
                        path : "seller-orders",
                        element : <SellerOrders/>
                    },
                    {
                        path : "seller-reviews",
                        element : <SellerReviews/>
                        
                    },
                    {
                        path : "seller-complaints",
                        element : <SellerComplaints/>
                    }
                    

                ]
            },
            {
                path: "admin-panel",
                element: <AdminPanel/>,
                children:[
                    {
                      path: "all-users",
                      element: <AllUsers/>
                    },
                    {
                      path: "all-products",
                      element: <AllProducts/>
                    },
                    {
                      path: "add-category",
                      element: <AddCategory/>
                    },
                    {
                        path : "order-managemnet",
                        element : <OrdersManagement/>
                    },
                    {
                        path : "complaint-review",
                        element : <AdminComplaintsReviews/>
                    },
                    {
                        path : "complaint-manager",
                        element : <AdminComplaintManager/>
                    },
                    {
                        path : "assign-delivery",
                        element : <AssignDeliveryAgent/>
                    },
                    {
                        path : "approve-seller",
                        element : <ApproveSellers/>
                    }
                    
                ]
            },
            
            
        ]
    }
])

export default router