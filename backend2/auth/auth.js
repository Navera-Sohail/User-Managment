import jwt from "jsonwebtoken";

const generateAccesstoken = async (user) => {
  const token = jwt.sign({ username: user.username });
};
