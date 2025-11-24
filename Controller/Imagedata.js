const vendor = require("../model/Imagedata");

const VendorData = async (req, res) =>{
    console.log("vendor data",req.body);
 
try {
    const {Vendor_name,Vendor_category} = req.body;

    if(!Vendor_name || !Vendor_category){
        return res.status(400).json({message:"All fields are required"});
    }

    let vendorimage = "";
    if(req.file){
        vendorimage = req.file.filename;

    }

    const vendorobject = new vendor({
        Vendor_image : vendorimage,
        Vendor_name,
        Vendor_category
    })

    await vendorobject.save();
    res.status(200).json({vendorobject, message:"Vendor created successfully"});

    
} catch (error) {
    console.log(error)
    res.status(500).json({message:"Internal server error"});
    
}}

module.exports = {VendorData}; 
