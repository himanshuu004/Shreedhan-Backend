const reviews = require("../models/reviews")

// const getReviews=(req,res)=>{
//     const {name , a}
// }


// 📦 Get all reviews
const getReviews = async (req, res) => {
  try {
    const allReviews = await reviews.find(); // fetch all docs from DB
    res.status(200).json(allReviews);
  } catch (error) {
    console.error("Error fetching reviews:", error.message);
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
};


const addReview=async(req,res)=>{
    const {name,address,review}=req.body

    if(!name || !address || !review){
        res.json({message:"Required Fiels Cant Be Empty!!"})
    }
    
    const newReview = await reviews.create({
        name,address,review
    })

    return res.json(newReview)

     
}

const editReview=(req,res)=>{
    res.json({message:"hello"})
}

module.exports = { getReviews,addReview,editReview }