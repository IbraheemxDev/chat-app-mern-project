// import { generateToken } from "../lib/utils.js";
// import User from "../models/User.js";
// import bcrypt from "bcryptjs";
// import cloudinary from "../lib/cloudinary.js";
// //SignUp a new User
// export const signup = async (req, res) => {
//   const { fullName, bio, email, password } = req.body;

//   try {
//     if (!fullName || !email || !password || !bio) {
//       return res.json({ success: false, message: "Missing details" });
//     }
//     const user = await User.findOne({ email });

//     if (user) {
//       return res.json({ success: false, message: "Account Already exists" });
//     }
//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, salt);

//     const newUser = await User.create({
//       fullName,
//       email,
//       password: hashedPassword,
//       bio,
//     });

//     const token = generateToken(newUser._id);
//     res.json({
//       success: true,
//       message: "Account created Successfully",
//       userData: newUser,
//       token,
//     });
//   } catch (error) {
//     console.log(error.message);
//     res.json({ success: false, message: error.message });
//   }
// };

// //controller for loign

// export const login = async (req, res) => {
//   const { email, password } = req.body;
//   try {
//     const userData = await User.findOne({ email });
//      if (!userData) {
//             return res.json({ success: false, message: "Invalid Credentials" });
//         }
//     const isPasswordCorrect = await bcrypt.compare(password, userData.password);
//     if (!isPasswordCorrect) {
//       return res.json({ success: false, message: "Invalid Credentials" });
//     }
//     const token = generateToken(newData._id);
//     res.json({ success: true, userData, token, message: "Login Successfully" });
//   } catch (error) {
//     console.log(error.message);
//     res.json({ success: false, message: error.message });
//   }
// };

// //controller to check if user is authneticated
// export const checkAuth = (req, res) => {
//   res.json({ success: true, user: req.user });
// };

// //Controller to update user profile details
// export const updateProfile = async (req, res) => {
//   try {
//     const { profilePic, bio, fullName } = req.body;
//     const userId = req.user._id; //logged in user ki unique id userId me save krti ha ye line
//     let updatedUser;

//     if (!profilePic) {
//       updatedUser = await User.findByIdAndUpdate(
//         userId,
//         { bio, fullName },
//         { new: true },
//       );
//     } else {
//       const upload = await cloudinary.uploader.upload(profilePic);
//       updatedUser = await User.findByIdAndUpdate(
//         userId,
//         { profilePic: upload.secure_url, bio, fullName },
//         { new: true },
//       );
//     }
//     res.json({ success: true, user: updatedUser });
//   } catch (error) {
//     console.log(error.message);
//     res.json({ success: false, message: error.message });
//   }
// };
import { generateToken } from "../lib/utils.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import cloudinary from "../lib/cloudinary.js";

// ========================= SIGNUP =========================
export const signup = async (req, res) => {
  const { fullName, bio, email, password } = req.body;

  try {
    // 1️⃣ Validate input
    if (!fullName || !email || !password || !bio) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // 2️⃣ Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Account already exists" });
    }

    // 3️⃣ Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4️⃣ Create new user
    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
      bio,
    });

    // 5️⃣ Generate token
    const token = generateToken(newUser._id);

    // 6️⃣ Send response
    res.status(201).json({
      success: true,
      message: "Account created successfully",
      userData: newUser,
      token,
    });

  } catch (error) {
    console.error("Signup error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ========================= LOGIN =========================
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1️⃣ Find user by email
    const userData = await User.findOne({ email });
    if (!userData) {
      return res.status(401).json({ success: false, message: "Invalid Credentials" });
    }

    // 2️⃣ Compare password
    const isPasswordCorrect = await bcrypt.compare(password, userData.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({ success: false, message: "Invalid Credentials" });
    }

    // 3️⃣ Generate token
    const token = generateToken(userData._id);

    // 4️⃣ Send response
    res.status(200).json({
      success: true,
      message: "Login successful",
      userData,
      token,
    });

  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ========================= CHECK AUTH =========================
export const checkAuth = (req, res) => {
  // req.user is set by protectRoute middleware
  res.status(200).json({ success: true, user: req.user });
};

// ========================= UPDATE PROFILE =========================
export const updateProfile = async (req, res) => {
  try {
    const { profilePic, bio, fullName } = req.body;
    const userId = req.user._id;

    let updatedUser;

    if (profilePic) {
      // Upload new profile picture to Cloudinary
      const upload = await cloudinary.uploader.upload(profilePic);
      updatedUser = await User.findByIdAndUpdate(
        userId,
        { profilePic: upload.secure_url, bio, fullName },
        { new: true }
      );
    } else {
      updatedUser = await User.findByIdAndUpdate(
        userId,
        { bio, fullName },
        { new: true }
      );
    }

    res.status(200).json({ success: true, user: updatedUser });

  } catch (error) {
    console.error("UpdateProfile error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
