const express = require("express")
const app = express();
// const connectDb=require("./config/connectionDB")
const cors = require("cors");
const { connect } = require("mongoose");
const dotenv = require("dotenv").config()

const isConnected = false;

async function connectdb(){
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    isConnected = true;
    console.log("✅ Connected to MongoDB successfully!");
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error.message);
  }
};

app.use(express.json())
app.use(cors())

app.use((req,res,next)=>{
  if(!isConnected){
    connectdb();
  }
  next();
})

app.use("/reviews",require("./routes/reviews"))

app.get("/",(req,res)=>{
  res.json({message:"Reviews on way....!"})
})

// const PORT = process.env.PORT || 5000;
// app.listen(PORT,()=>{
//     console.log(`Server is listening....${PORT}`)
// })

module.export = app