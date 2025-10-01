const userModel = require('../model/Auth');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

module.exports.registerUser = async (req, res, next) => {
  let { webmail, email, password } = req.body;
  webmail = webmail.trim();
  email = email.trim();
  const testWebmailRegex = /^[0-9]{9}@nitt\.edu$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  try {

    if (!testWebmailRegex.test(webmail)) {
      return res.status(400).json({ message: 'Invalid webmail ' });
    }

    if (!emailRegex.test(email)) {
      return res.status(400).json({ valid: false, message: "Invalid email format" });
    }


    if (webmail.toLowerCase() === email.toLowerCase()) {
      return res.status(400).json({ valid: false, message: "Webmail and email must be different" });
    }

    //  if webmail already exists
    const existingUser = await userModel.find({ webmail: webmail });
    const existingUserEmail = await userModel.find({ email: email });
    // console.log(existingUser)

    if (existingUserEmail.length > 0) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }
    if (existingUser.length > 0) {
      return res.status(400).json({ message: 'User with this webmail already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      webmail,
      email,
      password: hashedPassword
    });

    const token = user.generateAuthToken();

    // returning the user object and token in response
    res.status(201).json({ user, token });
  } catch (err) {
    return res.status(404).json({ message: 'Some Error occurred' })
  }
}

module.exports.loginUser = async (req, res, next) => {

  let { webmail, password } = req.body;
  webmail = webmail.trim();
  const testWebmailRegex = /^[0-9]{9}@nitt\.edu$/;


  try {


    // check if a webmail is a valid webmail or not=>check if a given webmail is of the form 205124056@nitt.edu where first 9 letters must be numbers
    if (!testWebmailRegex.test(webmail)) {
      return res.status(400).json({ message: 'Invalid webmail ' });
    }

    const user = await userModel.findOne({ webmail }).select('+password');

    // console.log("User present:", user);

    if (!user) {
      return res.status(401).json({ message: "User does not exist Signup first" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid webmail or password" });
    }

    const token = user.generateAuthToken();

    res.status(200).json({ user, token });
  } catch (err) {
    return res.status(404).json({ message: 'Some Error occurred' })
  }

}

module.exports.saveUserData = async (req, res, next) => {

  const { speed, time, webmail } = req.body;
  try {
    const user = await userModel.findOne({ webmail: webmail });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    if (user.scores.length > 0) {
      return res.status(400).json({ message: 'You had already taken the test' });
    }
    user.scores.push({ speed: speed, time: time });
    await user.save();
    res.status(200).json({ message: 'Score saved successfully', scores: user.scores });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }

}