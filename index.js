const express = require ('express')
const connectdb = require('./Config/db');
const dotenv = require('dotenv');
const cors = require('cors');

const app = express()

dotenv.config();

connectdb();

app.use(express.json());
app.use(cors());


const userRouter = require('./Routes/Userlogin');
app.use('/user',userRouter)

const imageRouter = require('./Routes/Imagedata');
app.use('/Data',imageRouter)



app.get("/",(req,res)=>res.send("itis working"))


const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});