import jwt from "jsonwebtoken";

const generateAccesstoken = async (user) => {
  const token = jwt.sign({ username: user.username }, "abcd", {
    expiresIn: "15min",
  });
  return token;
};

const generateRefreshtoken = async (user) => {
  const token = jwt.sign({ username: user.username }, "efgh", {
    expiresIn: "7d",
  });
  return token;
};

export { generateAccesstoken, generateRefreshtoken };
