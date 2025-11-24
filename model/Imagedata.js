const mongoose = require ("mongoose");

const imageSchema = mongoose.Schema({
    Vendor_image : {
        type : String,
        // required : true
    },
    Vendor_name :{
        type : String,
        // required : true
    },
    Vendor_category:{
        type: String,
    }

   
})

module.exports = mongoose.model("vendor",imageSchema)

