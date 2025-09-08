import { DataTypes, Model, Optional, Sequelize } from "sequelize";
import sequelize from "../config/database";

interface UserAttributes {
  id: number;
  name: string;
  email: string;
  password: string;
  referralCode: string;
  referrerId?: number | null;
  path: string; 
  wallet: number;
}

// Define interface for creation attributes (optional fields)
interface UserCreationAttributes extends Optional<UserAttributes, "id" | "referrerId" | "path" | "wallet"> {}

// Define the User model
class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public name!: string;
  public email!: string;
  public password!: string;
  public referralCode!: string;
  public referrerId?: number | null;
  public path!: string;
  public wallet!: number;
}


User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    referralCode: { type: DataTypes.STRING, unique: true },
    referrerId: { type: DataTypes.INTEGER, allowNull: true },
    path: {
      type: "LTREE", 
      allowNull: false,
    },
    wallet: { type: DataTypes.INTEGER, defaultValue: 0 },
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
  }
);

export default User;



export async function findUsersUnderPath(path: string, excludeId: number, limit = 5) {
  const result = await User.findAll({
    where: sequelize.literal(`path @> '${path}' AND id != ${excludeId}`),
    order: sequelize.literal('nlevel(path) DESC'),
    limit,
  });

  return result;
}
