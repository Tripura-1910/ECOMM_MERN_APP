const INTENTS = {

  // ================= AUTH =================


  LOGOUT: [
    "logout",
    "log out",
    "signout",
    "sign out",
    "exit account",
    "leave account"
  ],



  // ================= NAVIGATION =================

  SCROLL_UP: [
  "scroll up",
  "scroll upwards",
  "scroll the page up",
  "go up",
  "move up",
  "swipe up",
  "swipe upwards",
  "page up",
  "move the page up",
  "go to top",
  "scroll to top"
],

SCROLL_DOWN: [
  "scroll down",
  "scroll downwards",
  "scroll the page down",
  "go down",
  "move down",
  "swipe down",
  "swipe downwards",
  "page down",
  "move the page down",
  "scroll to bottom",
  "go to bottom"
],

SCROLL_LEFT: [
  "scroll left",
  "move left",
  "swipe left",
  "slide left",
  "go left"
],

SCROLL_RIGHT: [
  "scroll right",
  "move right",
  "swipe right",
  "slide right",
  "go right"
],




  OPEN_HOME: [
    "homepage",
    "go to homepage",
    "go home",
    "homepage",
    "go to homepage",
    "open home",
    "main page"
  ],

  OPEN_PROFILE: [
    "profile",
    "go to my profile",
    "my profile",
    "account",
    "account details",
    "open profile",
    "show my account",
    "view my profile"
  ],

  OPEN_SETTINGS: [
    "settings",
    "account settings",
    "open settings",
    "change settings"
  ],

  // ================= PRODUCTS =================
  SEARCH_PRODUCT: [
    "search product",
    "find product",
    "look for product",
    "search item",
    "find item"
  ],

  VIEW_PRODUCT: [
    "show product",
    "product details",
    "view product",
    "see product",
    "open product"
  ],

  RECENT_PRODUCTS: [
    "latest products",
    "new products",
    "recent products",
    "latest items",
    "new arrivals",
    "recent items"
  ],

  TRENDING_PRODUCTS: [
    "trending products",
    "popular products",
    "top products",
    "best selling",
    "hot products"
  ],

  // ================= CART =================
  OPEN_CART: [
    "my cart",
    "open cart",
    "open my cart",
    "show cart",
    "view cart",
    "shopping cart"
  ],

  ADD_TO_CART: [
    "add to cart",
    "add item to cart",
    "put in cart",
    "include in cart",
    "add this item"
  ],

  REMOVE_FROM_CART: [
    "remove from cart",
    "delete from cart",
    "remove item",
    "take out of cart"
  ],

  CLEAR_CART: [
    "clear cart",
    "clear my cart",
    "empty my cart",
    "empty cart",
    "remove all cart items"
  ],

  CART_TOTAL: [
    "cart total",
    "total price",
    "how much in cart",
    "cart amount"
  ],

  // ================= ORDERS =================
  PLACE_ORDER: [
    "place order",
    "checkout",
    "buy now",
    "order now",
    "confirm purchase"
  ],

  OPEN_ORDERS: [
    "orders",
    "my orders",
    "go to my orders",
    "view orders",
    "show orders",
    "order history"
  ],

  ORDER_STATUS: [
    "track order",
    "order status",
    "where is my order",
    "track my order",
    "delivery status"
  ],

  CANCEL_ORDER: [
    "cancel order",
    "cancel my order",
    "stop order",
    "abort order"
  ],

  RETURN_ORDER: [
    "return order",
    "return item",
    "send back product"
  ],

  // ================= PAYMENT =================
  PAYMENT_OPTIONS: [
    "payment options",
    "how to pay",
    "payment methods",
    "available payment"
  ],

  PAYMENT_STATUS: [
    "payment status",
    "did payment go through",
    "payment confirmation"
  ],

  REFUND_STATUS: [
    "refund status",
    "where is my refund",
    "refund progress"
  ],

  // ================= DELIVERY =================
  DELIVERY_TIME: [
    "delivery time",
    "when will it arrive",
    "estimated delivery",
    "delivery date"
  ],

  DELIVERY_CHARGES: [
    "delivery charges",
    "shipping cost",
    "shipping charges"
  ],

  CHANGE_ADDRESS: [
    "change address",
    "update delivery address",
    "edit shipping address"
  ],

  // ================= SUPPORT =================
  CONTACT_SUPPORT: [
    "contact support",
    "customer service",
    "talk to support",
    "help me"
  ],

  REPORT_ISSUE: [
    "report problem",
    "report issue",
    "something is wrong",
    "problem with order"
  ],

  // ================= CHAT CONTROL =================
  CLEAR_CHAT: [
    "clear chat",
    "clear all chat",
    "reset chat",
    "delete chat",
    "remove conversation"
  ],

  HELP: [
    "help",
    "what can you do",
    "assist me",
    "show commands"
  ]

};

module.exports = INTENTS;