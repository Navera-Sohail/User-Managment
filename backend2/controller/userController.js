import { generateAccesstoken, generateRefreshtoken } from "../auth/auth.js";
import { User } from "../db/dbconnection.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import crypto from "crypto";
export const RegisterController = async (req, res) => {
  console.log(req.body);
  console.log("BODY:", req.body);
  const { username, email, password } = req.body;
  const existUser = await User.findOne({ where: { username: username } });
  if (existUser) {
    return res.status(409).json("User is already exist");
  } else {
    const hashedPassword = await bcryptjs.hash(password, 10);
    const user = await User.create({
      ...req.body,
      password: hashedPassword,
    });
    return res.status(201).json({
      message: "User signup",
      userData: {
        username,
        email,
      },
    });
  }
};

export const loginController = async (req, res) => {
  if (!req.body) {
    return res.status(400).json("Request body is missing");
  }
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json("username or password missing");
  }
  try {
    const exist = await User.findOne({ where: { username: username } });
    if (exist != null) {
      const isValid = await bcryptjs.compare(password, exist.password);
      if (!isValid) {
        return res.status(401).json("credential invalid");
      }
      console.log(exist.dataValues);

      const accessToken = await generateAccesstoken(exist.dataValues);
      const refreshToken = await generateRefreshtoken(exist.dataValues);
      exist.update({ refreshToken: refreshToken });
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
      });
      return res.status(200).json({
        message: "user logged in",
        userData: {
          username: exist.dataValues.username,
          accessToken: accessToken,
          refreshToken: refreshToken,
        },
      });
    } else {
      return res.status(404).json("user not exist");
    }
  } catch (e) {
    console.log("error sweetie");
    res.status(500).json("internal error");
  }
};
export const refreshController = async (req, res) => {
  const refreshtoken = req.cookies.refreshToken;
  try {
    if (!refreshtoken) {
      return res.status(403).json("token is empty");
    }
    const user = await User.findOne({ where: { refreshToken: refreshtoken } });
    jwt.verify(refreshtoken, "efgh", async (error, decoded) => {
      if (error) {
        return res.status(403).json("invalid token");
      }
      const token = await generateAccesstoken(user.dataValues);
      return res.status(200).json({ accessToken: token });
    });
  } catch (err) {
    return res.status(500).json("internal error");
  }
};

export const logoutController = async (req, res) => {
  const refreshtoken = req.cookies.refreshToken;
  if (!refreshtoken) {
    return res.status(403).json("token is empty");
  }
  const user = await User.findOne({ where: { refreshToken: refreshtoken } });
  if (user != null) {
    user.update({ refreshToken: null });
  }
  res.clearCookie("refreshToken");
  return res.status(200).json("logout");
};

export const profileController = async (req, res) => {
  return res.json("Dashboard");
};

export const authenticateToken = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json("Invalid token");
  }
  jwt.verify(token, "abcd", async (error, decoded) => {
    if (error) {
      return res.status(403).json("Token expired");
    }
  });

  next();
};

export const changePasswordController = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    console.log("CHANGE PASSWORD BODY:", req.body);
    console.log("HEADERS:", req.headers.authorization);

    if (!currentPassword || !newPassword) {
      return res.status(400).json("All fields are required");
    }

    if (!req.headers.authorization) {
      return res.status(401).json("No token provided");
    }

    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, "abcd");

    const user = await User.findOne({
      where: { username: decoded.username },
    });
    if (!user) {
      return res.status(404).json("user not found");
    }

    const isMatch = await bcryptjs.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(401).json("Current password incorrect");
    }

    const hashed = await bcryptjs.hash(newPassword, 10);
    await user.update({ password: hashed });

    res.clearCookie("refreshToken", {
      httpOnly: true,
      sameSite: "strict",
      secure: false,
    });

    return res.status(200).json({
      message: "Password updated successfully",
      logout: true,
    });
  } catch (err) {
    return res.status(500).json("internal server error");
  }
};

export const forgetPasswordController = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ where: { email } });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const resetToken = crypto.randomBytes(32).toString("hex");
  const expiry = new Date(Date.now() + 15 * 60 * 1000); // 15 mins

  user.reset_token = resetToken;
  user.reset_token_expiry = expiry;
  await user.save();

  const resetLink = `http://localhost:3000/reset-password/${resetToken}`;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "yourgmail@gmail.com",
      pass: "your_app_password",
    },
  });

  await transporter.sendMail({
    from: "yourgmail@gmail.com",
    to: email,
    subject: "Reset Password",
    html: `
    <h3>Reset Your Password</h3>
    <p>Click the link below:</p>
    <a href="${resetLink}">${resetLink}</a>
  `,
  });
  console.log("Reset link:", resetLink);

  res.json({ message: "Reset link sent to email" });
};

export const resetPasswordController = async (req, res) => {
  const { token, newPassword } = req.body;

  const user = await User.findOne({
    where: {
      reset_token: token,
    },
  });

  if (!user) {
    return res.status(400).json({ message: "Invalid token" });
  }

  if (user.reset_token_expiry < new Date()) {
    return res.status(400).json({ message: "Token expired" });
  }

  const hashedPassword = await bcryptjs.hash(newPassword, 10);

  user.password = hashedPassword;
  user.reset_token = null;
  user.reset_token_expiry = null;

  await user.save();

  res.json({ message: "Password updated successfully" });
};
