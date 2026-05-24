


const backendDomain = "http://localhost:8080"

const SummaryApi = {
    SignUP : {
        url: `${backendDomain}/api/signup`,
        method: "post"
    },
    SignIn : {
        url: `${backendDomain}/api/signin`,
        method: "post"
    },
    currentUser : {
        url: `${backendDomain}/api/user-details`,
        method: "get"
    },
    logout_user : {
        url: `${backendDomain}/api/userLogout`,
        method: "get"
    },
    deleteUser : {
        url: `${backendDomain}/api/deleteUser`,
        method: "delete"
    },
    allUsers : {
        url: `${backendDomain}/api/all-users`,
        method: "get"
    },
    updateUserRole : {
        url : `${backendDomain}/api/update-user-role`,
        method: "post"
    },
    uploadProduct : {
        url : `${backendDomain}/api/upload-product`,
        method : "post"
    },
    updateProduct : {
        url : `${backendDomain}/api/update-product`,
        method : 'post'
    },
    getAllProduct : {
        url : `${backendDomain}/api/get-all-product`,
        method : "get"
    },
    deleteProduct : {
        url : `${backendDomain}/api/delete-product`,
        method : "post"
    },
    getCategoryProduct : {
        url :`${backendDomain}/api/get-categoryProduct`,
        method : "get"
    },
    addNewCategory :{
        url :`${backendDomain}/api/add-new-category`,
        method : "post"
    },
    fetchCategory : {
        url :`${backendDomain}/api/get-category`,
        method : "get"
    },
    categoryWiseProduct : {
        url : `${backendDomain}/api/category-product`,
        method : "post"
    },
    fetchProductDetails : {
        url : `${backendDomain}/api/product-detail`,
        method : "post"
    },
    addToCartProduct : {
        url : `${backendDomain}/api/add-to-cart`,
        method : "post"
    },
    getCartProductCount : {
        url : `${backendDomain}/api/getCartCount`,
        method : "get"
    },
    cartViewProduct : {
        url : `${backendDomain}/api/view-cart-product`,
        method : "get"
    },
    updateCartProductQuantity : {
        url : `${backendDomain}/api/update-cart-quantity`,
        method : "post"
    },
    deleteCartProducts : {
        url : `${backendDomain}/api/delete-cart-product`,
        method : "post"
    },
    searchProducts : {
        url : `${backendDomain}/api/search`,
        method : "get"
    },
    filterProduct : {
        url : `${backendDomain}/api/filter-category-product`,
        method : "post"
    },
    AddUserAddress : {
        url : `${backendDomain}/api/add-address`,
        method : "post"
    },
    getUserAddress : {
        url : `${backendDomain}/api/get-address`,
        method : "get"
    },
    addToWishBag : {
        url : `${backendDomain}/api/add-to-wishlist`,
        method : "post"
    },
    getUserWishList : {
        url : `${backendDomain}/api/get-wishlist`,
        method : "get"
    },
     removeUserWishList : {
        url : `${backendDomain}/api/delete-from-wishlist`,
        method : "delete"
    },
    moveToCartWishList : {
        url : `${backendDomain}/api/move-to-cart-wishlist`,
        method : "post"
    },
    updateUserAddress : {
        url : `${backendDomain}/api/update-address`,
        method : "put"
    },
    deleteUserAddress : {
        url : `${backendDomain}/api/delete-address`,
        method : "delete"
    },
    createOrder : {
        url : `${backendDomain}/api/create-order`,
        method : "post"
    },
    getUserOrder : {
      url : `${backendDomain}/api/my-orders`,
      method : "post"
    },
    cancelUserOrder : {
      url : `${backendDomain}/api/cancel-order`,
      method : "post"
    },
    getUserOrderCount : {
        url : `${backendDomain}/api/get-orders-count`,
        method : "get"
    },
    getAdminOrders : {
        url : `${backendDomain}/api/admin-orders-get`,
        method : "get"
    },
    updateOrderStatusAdmin : {
        url : `${backendDomain}/api/admin-order-status-update`,
        method : "put"
    },
    addNewReview : {
        url : `${backendDomain}/api/add-review`,
        method : "post"
    },
    addComplaintsUser : {
        url : `${backendDomain}/api/add-complaint`,
        method : "post"
    },
    getProductReviews : {
        url : `${backendDomain}/api/get-product-review`,
        method : "get"

    },
    getAllReviewsAdmin : {
        url : `${backendDomain}/api/fetch-all-reviews`,
        method : "get"
    },
    getUserComplaintsAll  : {
        url :`${backendDomain}/api/get-user-complaints`,
        method : "get"
    },
    fetchUserReviewsUser : {
        url :`${backendDomain}/api/fetch-user-reviews`,
        method : "get"
    },
    updateReviewStatusAdmin : {
        url : `${backendDomain}/api/update-review-status`,
        method : "post"
    },
    getUserAdminComplaints : {
        url : `${backendDomain}/api/get-complaints`,
        method : "get"
    },
    updateUserAdminComplaints : {
        url : `${backendDomain}/api/update-complaint-status`,
        method : "put"
    },
    replyUserAdminComplaints : {
        url : `${backendDomain}/api/reply-complaint`,
        method : "put"
    },
    emailSubscribe : {
        url : `${backendDomain}/api/subscribe`,
        method : "post"
    },
    adminStatistics : {
        url : `${backendDomain}/api/admin-statistics`,
        method : "get"
    },
    fetchAllCategoryAdmin : {
        url : `${backendDomain}/api/get-all-categories`,
        method : "get"
    },
    updateCategoryAdmin : {
        url : `${backendDomain}/api/update-category`,
        method : "put"
    },
    deleteCategoryAdmin : {
        url : `${backendDomain}/api/delete-category`,
        method : "delete"
    },
    updateNewProfilePic : {
        url : `${backendDomain}/api/update-profile-pic`,
        method : "post"
    },
    removeProfilePic : {
        url : `${backendDomain}/api/remove-profile-pic`,
        method : "post"
    },
    sellerUploadProduct : {
        url : `${backendDomain}/api/seller-add-products`,
        method : "post"
    },
    sellerEditProduct : {
        url : `${backendDomain}/api/seller-update-products`,
        method : "put"
    },
    sellerGetProduct : {
        url : `${backendDomain}/api/seller-get-products`,
        method : "get"
    },
    sellerDeleteProduct : {
        url : `${backendDomain}/api/seller-delete-products`,
        method : "delete"
    },
    sellerGetOrders : {
        url : `${backendDomain}/api/seller-orders`,
        method : "get"
    },
    updateSellerOrderStatus : {
        url : `${backendDomain}/api/seller-update-order-status`,
        method : "put"
    },
    getSellerComplaints : {
        url : `${backendDomain}/api/seller-complaints`,
        method : "get"
    },
    updateSellerComplaint : {
        url : `${backendDomain}/api/seller-update-complaint`,
        method : "put"
    },
    sellerStatistics : {
        url : `${backendDomain}/api/seller-statistics`,
        method : "get"
    },
    sellerDashboardExtras : {
        url : `${backendDomain}/api/seller-dashboard-extras`,
        method : "get"
    },
    fetchSellerReviews : {
        url : `${backendDomain}/api/get-all-reviews`,
        method : "get"
    },
    ordersWithoutAgent : {
        url : `${backendDomain}/api/ordersWithoutAgents`,
        method : "get"
    },
    getDeliveryAgents : {
        url : `${backendDomain}/api/get-delivery-agents`,
        method : "get"
    },
    assignDeliveryAgent : {
        url : `${backendDomain}/api/assign-delivery-agent`,
        method : "put"
    },
    assignedOrdersDeliveryAgent : {
        url : `${backendDomain}/api/delivery-agent-assigned-orders`,
        method : "get"
    },
    updateDeliveryStatus : {
        url : `${backendDomain}/api/update-delivery-status`,
        method : "put"
    },
    getActiveDeliveries : {
        url : `${backendDomain}/api/delivery-agent-active-deliveries`,
        method : "get"
    },
    getDeliveryHistory : {
        url : `${backendDomain}/api/delivery-agent-history-deliveries`,
        method : "get"
    },
    sellerRegister : {
        url : `${backendDomain}/api/seller-register`,
        method : "post"
    },
    adminFetchAllSellers : {
        url : `${backendDomain}/api/fetch-all-sellers`,
        method : "get"
    },
    adminUpdateSellerStatus : {
        url : `${backendDomain}/api/update-seller-status`,
        method : "put"
    },
    fetchLatestProducts : {
        url : `${backendDomain}/api/fetch-latest-products`,
        method : "get"
    },
    recommendedProducts : {
        url : `${backendDomain}/api/recommended-products`,
        method : "get"
    },
    updatePaymentStatus : {
        url : `${backendDomain}/api/update-payment-status`,
        method : "put"
    },
    aiChatBot : {
        url : `${backendDomain}/api/chatbot`,
        method : "post"
    },
    aiProductsRecommendation : {
        url :`${backendDomain}/api/ai-recommendations`,
        method : "get"
    },
    deleteOrder : {
        url : `${backendDomain}/api/delete-order`,
        method : "delete"
    },
    forgotPassword : {
        url : `${backendDomain}/api/forgot-password`,
        method : "post"
    },
    resetPassword : {
        url : `${backendDomain}/api/reset-password`,
        method : "post"
    },
    agentRegister : {
        url : `${backendDomain}/api/delivery-agent-new-registration`,
        method : "post"
    }

    





 
}


export default SummaryApi