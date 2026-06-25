const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);

const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const mongoose = require("mongoose")
const app = express()
const noterouter = require("./routes/Note_routes")
const userRoute = require("./routes/user_router")

app.use(express.json())


app.use('/api/notes',noterouter)
app.use('/api/user',userRoute)

dotenv.config()
const PORT = 5000

app.listen(PORT,()=>console.log(`server connected at ${PORT}`))
mongoose.connect(process.env.MONGO_URI)
.then(()=>{   
    console.log("MONGODB connected")
})
.catch(err=>console.log(err))