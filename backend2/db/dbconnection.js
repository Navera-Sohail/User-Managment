import { Sequelize } from "sequelize";
import createUserModel from "../model/userModel.js";
let User = null;
export const DBconnection = async (database, username, password) => {
  const sequelize = new Sequelize(database, username, password, {
    host: "localhost",
    dialect: "postgres",
  });

  try {
    await sequelize.authenticate();
    User = await createUserModel(sequelize);
    await sequelize.sync({ alter: true });
    console.log("DB connect successfully✅");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

export { User };
