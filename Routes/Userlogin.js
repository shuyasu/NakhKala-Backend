const router = require("express").Router();
const user = require("../Controller/Userlogin");



router.post("/login",user.login);
router.get("/getlogindata",user.getlogindata)




module.exports = router