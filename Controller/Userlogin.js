const user = require("../model/Userlogin");

const login = async (req, res) =>{

    const {name,email,password,mobile_number} = req.body;

    if(!name || !email || !password || !mobile_number){
        return res.status(400).json({message:"All fields are required"});
    }
    
    const mail = await user.findOne({email});
    if(mail){
        return res.status(400).json({message:"Email already exists"});
    }

    const user1 = new user({
        name,
        email,
        password,
        mobile_number
    })

    await user1.save();
    res.status(200).json({user1, message:"User created successfully"});

}

const getlogindata = async (req, res) => {

    const userdata = await user.find( );
    res.status(200).json({userdata})
}

module.exports = {login, getlogindata};