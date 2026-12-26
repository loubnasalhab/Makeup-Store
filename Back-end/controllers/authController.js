import bcrypt from "bcrypt";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
// دالة مساعدة لإنشاء التوكن (صالح لمدة 7 أيام)
const generateToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

export const register = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;
    // find user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).send("worng email or passwprd");
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
    });

    const token = generateToken(newUser);

    res.status(201).json({
      message: "Registered successfully",
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    console.error("❌ الخطأ هو:", error);
    res.status(500).send({ Message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    //find
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).send("worng email or password !");
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (passwordMatch) {
      const token = generateToken(user);

      res.status(200).json({
        message: "Logged in successfully!",
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } else {
      res.status(401).send("worng email or password !");
    }
  } catch (error) {
    console.error("❌ الخطأ هو:", error);

    res.status(500).send({ Message: error.message });
  }
};
