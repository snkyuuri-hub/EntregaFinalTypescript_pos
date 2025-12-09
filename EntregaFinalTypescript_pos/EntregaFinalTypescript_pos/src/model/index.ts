import sequelize from "../config/database";
import Book from "./book/Book";
import Publisher from "./publishers/Publisher";
import User from "./user/User";

Book.hasMany(Publisher, {
  foreignKey: {
    name: "bookId",
    allowNull: false,
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  },
});

Publisher.belongsTo(Book, {
  foreignKey: {
    name: "bookId",
    allowNull: false,
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  },
});

sequelize
  .sync({
    force: false,
    alter: true,
  })
  .then(() => {
    console.log("Todas as tabelas foram sincronizadas com sucesso.");
  })
  .catch((error: unknown) => {
    console.error("Erro ao sincronizar tabelas:", error);
  });

export default {
  Book,
  Publisher,
  User,
};