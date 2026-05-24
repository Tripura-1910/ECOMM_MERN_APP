const express = require('express')

const router = express.Router()

const userSignUpController = require('../controller/userSignUp')
const userSignInController = require('../controller/userSignIn')
const userDetailsController = require('../controller/userDetails')
const authToken = require('../middleware/autthToken')
const userLogout = require('../controller/userLogout')
const allUsersController = require('../controller/allUser')
const updateUserRole = require('../controller/updateUserRole')
const UploadProductController = require('../controller/uploadProduct')
const updateProductController = require('../controller/updateProduct')
const getProductController = require('../controller/getProduct')
const deleteProductController = require('../controller/deleteProduct')
const getCategoryProduct = require('../controller/product/getCategoryProduct')
const addNewCategory = require('../controller/category/addNewCategory')
const getCategory = require('../controller/category/getCategory')
const getCategoryWiseProduct = require('../controller/product/getCategoryWiseProduct')
const getProductDetails = require('../controller/product/getProductDetails')
const addToCartController = require('../controller/addToCart')
const countAddToCartProduct = require('../controller/cartCountProduct')
const addToCartViewProduct = require('../controller/addToCartView')
const updateCartQuantity = require('../controller/updateCartQuantity')
const deleteCartProduct = require('../controller/deleteCartProduct')
const searchProduct = require('../controller/searchProduct')
const filterProductController = require('../controller/product/filterProduct')
const addAddressController = require('../controller/saveUserAddress')
const getUserAddressController = require('../controller/getUserAddressController')
const updateAddressController = require('../controller/updateUserAddress')
const deleteAddressController = require('../controller/deleteUserAddress')
const createOrderController = require('../controller/createOrderController')
const getUserOrdersController = require('../controller/getUserOrderController')
const cancelOrderController = require('../controller/cancelUserOrder')
const getUserOrderCountController = require('../controller/getUserOrderCount')
const getAllOrdersAdminController = require('../controller/admin/adminUserOrdersAll')
const adminUpdateOrderStatusController = require('../controller/admin/adminOrderStatusUpdate')
const createReviewController = require('../controller/addReviewController')
const getProductReviewsController = require('../controller/getProductReviewController')
const { getAllReviews } = require('../controller/admin/getAllReviews')
const { updateReviewStatus } = require('../controller/admin/updateReviewStatus')
const addComplaintController = require('../controller/addComplaint')
const getUserComplaints = require('../controller/getUserComplaints')
const getUserReviewsController = require('../controller/fetchUserReviewsUser')
const getAllComplaintsController = require('../controller/admin/getAllComplaints')
const replyComplaintController = require('../controller/admin/replyToComplaints')
const updateComplaintStatusController = require('../controller/admin/changeComplaintStatus')
const subscriberController = require('../controller/suscriber/suscriberController')
const getDashboardStatsController = require('../controller/admin/adminStatistics')
const getAllCategories = require('../controller/category/getAllCategories')
const updateCategoryController = require('../controller/category/editCategory')
const deleteCategoryController = require('../controller/category/deleteCategory')
const updateProfilePicController = require('../controller/updateProfilePic')
const removeProfilePicController = require('../controller/removeProfilePic')
const sellerAddProductController = require('../controller/seller/addProduct')
const getSellerProductsController = require('../controller/seller/getSellerProducts')
const sellerUpdateProductController = require('../controller/seller/updateSellerProducts')
const sellerDeleteProductController = require('../controller/seller/deleteSellerProducts')
const getSellerOrdersController = require('../controller/seller/getOrdersSeller')
const sellerUpdateOrderStatusController = require('../controller/seller/updateStatusOrder')
const getSellerComplaintsController = require('../controller/seller/fetchComplaints')
const updateSellerComplaintController = require('../controller/seller/updateComplaint')
const sellerStatisticsController = require('../controller/seller/sellerStat')
const sellerDashboardExtrasController = require('../controller/seller/sellerDashExtras')
const getSellerReviewsController = require('../controller/seller/fetchReviews')
const getOrdersForAssignment = require('../controller/admin/ordersForAssignment')
const getDeliveryAgents = require('../controller/admin/getDeliveryAgents')
const assignDeliveryAgent = require('../controller/admin/assignAgent')
const getAssignedOrders = require('../controller/delivery/getAssignedOrders')
const updateDeliveryStatus = require('../controller/delivery/updateDeliveryStatus')
const getActiveDeliveries = require('../controller/delivery/activeDeliveries')
const getDeliveryHistory = require('../controller/delivery/deliveryHistory')
const sellerRegisterController = require('../controller/seller/sellerRegistration')
const getAllSellersController = require('../controller/admin/fetchAllSellers')
const updateSellerStatusController = require('../controller/admin/approveSeller')
const getLatestProductsController = require('../controller/product/fetchLatestProducts')
const getRecommendedProductsController = require('../controller/product/userRecommendedProducts')
const updatePaymentStatusController = require('../controller/delivery/updatePaymentStatus')
const aiAssistantController = require('../controller/Chatbot/aiChatBot')
const aiProductRecommendationController = require('../controller/product/aiProductReccommendation')
const adminDeleteOrderController = require('../controller/admin/deleterOrder')
const forgotPasswordController = require('../controller/forgotPassword')
const resetPasswordController = require('../controller/resetPassword')
const addToWishlist = require('../controller/addToWishList')
const getWishlist = require('../controller/getUserWishlist')
const removeFromWishlist = require('../controller/removeFromWishlist')
const moveToCart = require('../controller/moveToCartFromWishList')
const registerDeliveryAgent = require('../controller/delivery/register')








router.post('/signup', userSignUpController)
router.post('/signin', userSignInController)
router.get('/user-details', authToken, userDetailsController)
router.get('/userLogout',userLogout)


//admin panel
router.get("/all-users",authToken, allUsersController)
router.post("/update-user-role",authToken, updateUserRole)
router.post("/upload-product",authToken,UploadProductController)
router.post("/update-product",authToken,updateProductController)
router.get("/get-all-product",getProductController)
router.post("/delete-product",authToken,deleteProductController)

//Home Page
router.get("/get-categoryProduct",getCategoryProduct)


router.post("/add-new-category",addNewCategory)
router.get("/get-category",getCategory)
router.post("/category-product", getCategoryWiseProduct)
router.post("/product-detail",getProductDetails)
router.post("/filter-category-product",filterProductController)
router.get("/fetch-latest-products",getLatestProductsController)
router.get("/recommended-products",authToken,getRecommendedProductsController)


router.post("/add-to-cart",authToken,addToCartController)
router.get("/getCartCount",authToken,countAddToCartProduct)
router.get("/view-cart-product",authToken,addToCartViewProduct)
router.post("/update-cart-quantity",authToken,updateCartQuantity)
router.post("/delete-cart-product",authToken,deleteCartProduct)
router.post("/add-to-wishlist",authToken,addToWishlist)
router.get("/get-wishlist",authToken,getWishlist)
router.delete("/delete-from-wishlist/:id",authToken,removeFromWishlist)
router.post("/move-to-cart-wishlist",authToken,moveToCart)


router.get("/search",searchProduct)

router.post("/add-address", authToken, addAddressController)
router.get("/get-address", authToken, getUserAddressController)
router.put("/update-address", authToken, updateAddressController)
router.delete("/delete-address", authToken, deleteAddressController)

router.post(
  "/update-profile-pic",
  authToken,
  updateProfilePicController
)
router.post("/remove-profile-pic", authToken, removeProfilePicController)

router.post("/create-order", authToken, createOrderController)
router.get("/my-orders", authToken, getUserOrdersController)
router.put("/cancel-order", authToken, cancelOrderController)
router.get("/get-orders-count", authToken, getUserOrderCountController)
router.post("/add-review",authToken,createReviewController)
router.get("/get-product-review/:productId",getProductReviewsController)
router.post("/add-complaint",authToken,addComplaintController)
router.get("/get-user-complaints",authToken,getUserComplaints)
router.get("/fetch-user-reviews",authToken,getUserReviewsController)


router.get("/admin-orders-get",authToken,getAllOrdersAdminController)
router.put("/admin-order-status-update",adminUpdateOrderStatusController)
router.get("/fetch-all-reviews",getAllReviews)
router.get("/get-all-categories",getAllCategories)
router.put("/update-category",updateCategoryController)
router.delete("/delete-category",deleteCategoryController)
router.post("/update-review-status/:id",updateReviewStatus)
router.get("/get-complaints",authToken,getAllComplaintsController)
router.put("/reply-complaint",authToken,replyComplaintController)
router.put("/update-complaint-status",authToken,updateComplaintStatusController)
router.get("/admin-statistics",authToken,getDashboardStatsController)
router.get("/ordersWithoutAgents",authToken,getOrdersForAssignment)
router.get("/get-delivery-agents",authToken,getDeliveryAgents)
router.put("/assign-delivery-agent/:orderId",authToken,assignDeliveryAgent)
router.get("/fetch-all-sellers",getAllSellersController)
router.put("/update-seller-status/:id",authToken,updateSellerStatusController)
router.delete("/delete-order/:orderId",adminDeleteOrderController)



router.post("/subscribe",subscriberController)


router.post("/seller-register", sellerRegisterController)
router.post("/seller-add-products", authToken, sellerAddProductController)
router.get("/seller-get-products", authToken, getSellerProductsController)
router.put("/seller-update-products/:productId", authToken, sellerUpdateProductController)
router.delete("/seller-delete-products/:productId", authToken, sellerDeleteProductController)
router.get("/seller-orders", authToken, getSellerOrdersController)
router.put("/seller-update-order-status/:orderId", authToken,sellerUpdateOrderStatusController)
router.get("/seller-complaints", authToken, getSellerComplaintsController)
router.put("/seller-update-complaint/:complaintId", authToken, updateSellerComplaintController)
router.get("/seller-statistics", authToken, sellerStatisticsController)
router.get("/seller-dashboard-extras", authToken, sellerDashboardExtrasController)
router.get("/get-all-reviews", authToken, getSellerReviewsController)



router.post("/delivery-agent-new-registration",registerDeliveryAgent)
router.get("/delivery-agent-assigned-orders", authToken,getAssignedOrders) 
router.put("/update-delivery-status/:orderId", authToken, updateDeliveryStatus)
router.get("/delivery-agent-active-deliveries", authToken,getActiveDeliveries)
router.get("/delivery-agent-history-deliveries", authToken,getDeliveryHistory)
router.put("/update-payment-status", authToken, updatePaymentStatusController)

router.post("/chatbot", authToken, aiAssistantController)
router.get("/ai-recommendations", authToken, aiProductRecommendationController)

router.post("/forgot-password", forgotPasswordController)
router.post("/reset-password/:token", resetPasswordController)



module.exports = router