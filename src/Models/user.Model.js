const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "name is required for creating new user"],
    },
    email: {
      type: String,
      required: [true, "Email is required for creating new user "],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Invalid email format",
      ],
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters long"],
      select: false, // not return password in any call
    },
  },
  { timestamps: true },
);

// Hash password before saving
userSchema.pre("save", async function () {
  //agar passwor modified nhi hua to next me jao
  if (!this.isModified("password")) return;
  // only hash the password if it has been modified
  try {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(this.password, salt);
    this.password = hash;
  } catch (err) {
    console.log("the error in hash password:", err);
  }
});

// Method to compare password during login
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const userModel = mongoose.model("user", userSchema);
module.exports = userModel;
