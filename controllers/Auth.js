const userModel = require('../model/Auth');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

module.exports.registerUser = async (req, res,next)=> {
 const { webmail,email,password } = req.body;

//  if email already exists

const existingUser = await userModel.find({webmail:webmail});
 if (existingUser.length>0) {
   return res.status(400).json({ message: 'User with this email already exists' });
 }
 
 const hashedPassword = await bcrypt.hash(password, 10);

  const user=await userModel.create({
    webmail,
    email,
    password:hashedPassword
  });

  const token = user.generateAuthToken();

  // returning the user object and token in response
  res.status(201).json({ user, token });
}

module.exports.loginUser = async (req, res,next)=> {

  const { webmail, password } = req.body;
  const user = await userModel.findOne({webmail}).select('+password');

  if(!user){
    return res.status(401).json({message:"Invalid webmail or password"});
  }

  const isPasswordValid=await bcrypt.compare(password,user.password);

  if(!isPasswordValid){
    return res.status(401).json({message:"Invalid email or password"});
  }

  const token=user.generateAuthToken();

  res.status(200).json({user,token});

}

module.exports.saveUserData = async (req, res,next)=> {

  const {speed,time,webmail}=req.body;
  try {
    const user = await userModel.findOne({ webmail: webmail }); 
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    if(user.scores.length>0){
      return res.status(400).json({ message: 'You had already taken the test' });
    }
    user.scores.push({ speed: speed, time: time });
    await user.save();
    res.status(200).json({ message: 'Score saved successfully', scores: user.scores });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }

}