const mongoose = require("mongoose")

const userAddress = new mongoose.Schema(
{
  userId : String,
  fullName : String,
  pincode : Number,
  phoneNumber : Number,
  address : String,
  city : String,
  state : String,
  country: {
      type: String,
      default: "India",
    },


},
{
    timestamps : true
}
)

const userAddressModel = mongoose.model("userAddress", userAddress)

module.exports = userAddressModel