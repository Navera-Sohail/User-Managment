import { User } from "../db/dbconnection.js";
import bcryptjs from "bcryptjs";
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
    return res.status(201).json(user);
  }
};

export const loginController = async (req, res) => {
  const { username, password, email } = req.body;
  try {
    const exist = await User.findOne({ where: { username: username } });
    if (exist != null) {
      const isValid = bcryptjs.compare(password, exist.password);
      if (!isValid) {
        return res.status(401).json("credential invalid");
      }
      return res.status(200).json(exist);
    }
  } catch (e) {
    console.log("error sweetie");
    res.status(500).json("internal error");
  }
};
