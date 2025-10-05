const mongoose = require('mongoose')

const reviewsSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },

    address:{
        type:String,
        required:true
    },

    review:{
        type:String,
        required:true
    }
},{timestamps:true})

module.exports = mongoose.model("reviews",reviewsSchema)

