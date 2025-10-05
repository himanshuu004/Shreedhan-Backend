const express = require("express")
const { getReviews,addReview,editReview } = require("../controller/reviews")
const router=express.Router()

router.get("/",getReviews) //to fetch all the comments
router.post("/",addReview)//create new comment
router.get("/:id",editReview)//edit comment


module.exports=router