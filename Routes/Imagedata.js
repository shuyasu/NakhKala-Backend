console.log("✅ Imagedata router loaded");
const router = require("express").Router();
const vendor = require("../Controller/Imagedata");
const upload = require("../Images/VendorImages");


router.post("/vendor",upload.single("Vendor_image"),vendor.VendorData);

// for making multiple uploads
// upload.fields([
//     { name: "image", maxCount: 1 },
//     { name: "memberShipFile", maxCount: 1 }
//   ]),

router.get("/check", (req, res) => {
    console.log("✅ Image router is working");
  res.send("✅ Image router is working");
});

module.exports = router