const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
  webmail:{
    type:String,  
    required:true,
    unique:true,

  },
  email:{
    type:String,  
    required:true,
    unique:true,

  },
  password:{
    type:String,
    required:true,
    select:false,//jab bhi user ka data milega to password nahi milega,agr aapko password chahiye toh userModel.findOne({email}).select('+password').
    minLength:[6,"Password must be at least 6 characters long"],
  },
  scores:[{
    speed:{
      type:Number,
      default:0,
    },
    time:{
      type:Number,
      default:0,
    }}]
});

userSchema.methods.generateAuthToken = function() {
  
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
}

const userModel = mongoose.model('User', userSchema);

module.exports = userModel;
