import { DataTypes, Model, InferAttributes, InferCreationAttributes } from "@sequelize/core";
import sequelize from "../../config/database";

class Book extends Model<InferAttributes<Book>, InferCreationAttributes<Book>> {
  declare id: number;
  declare title: string;
  declare author: string;
  declare year: number;
  declare isbn: string | null;
  declare reference: string; // 🔹 adicionado
}

Book.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    author: { type: DataTypes.STRING, allowNull: false },
    year: { type: DataTypes.INTEGER, allowNull: false },
    isbn: { type: DataTypes.STRING, unique: true, allowNull: true },
    reference: { type: DataTypes.STRING, allowNull: false, unique: true }, 
  },
  {
    sequelize,
    modelName: "Book",
    tableName: "books",
  }
);

export default Book;