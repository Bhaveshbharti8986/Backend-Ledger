const userModel = require("../Models/user.Model");
const jwt = require("jsonwebtoken");

const config = require("../Config/config");
const  {sendRegistrationEmail, sendOtpEmail} = require("../Services/email.Service");
/**
 *-user register controller
 *-POST /api/auth/register
 */
async function register(req, res) {
  const { email, name, password } = req.body;
  const isExists = await userModel.findOne({
    email: email,
  });
  if (isExists) {
    return res.status(400).json({
      success: false,
      message: "User already exists try different email",
    });
  }

  try {
    const user = await userModel.create({ name, email, password });
    const token = jwt.sign({ id: user._id }, config.JWT_SECRET, {
      expiresIn: "1d",
    });
   await sendRegistrationEmail(user.email, user.name);
  

    res.cookie("token", token, { httpOnly: true });
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

/**
 * user login controller
 * POST /api/auth/login
 */
async function login(req, res) {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email: email }).select("+password");
  if (!user) {
    return res.status(400).json({
      success: false,
      message: "User not found",
    });
  }
  const isPasswordMatched = await user.comparePassword(password);
  if (!isPasswordMatched) {
    return res.status(400).json({
      success: false,
      message: "Password not matched",
    });
  }
  const token = jwt.sign({ id: user._id }, config.JWT_SECRET, {
    expiresIn: "1d",
  });
  res.cookie("token", token, { httpOnly: true });
  res.status(200).json({
    success: true,
    message: "User logged in successfully",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    token,
  });
}

module.exports = {
  register,
  login,
};
