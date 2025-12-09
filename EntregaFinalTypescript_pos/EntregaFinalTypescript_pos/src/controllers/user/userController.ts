import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import ADMIN_EMAIL from "../../constants/admin";
import userRepository from "../../model/user/userRepository";
import { ADMIN_EMAIL } from "../../constants/admin";


// 🔹 Tipagem extra para req.user (adicionada pelo middleware de auth)
interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    name: string;
    email: string;
    token: string;
  };
}

const createUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400).json({ message: "Email, password and name is required" });
      return;
    }

    const userExist = await userRepository.findByEmail(email);
    if (userExist) {
      res.status(400).json({ message: "Email já existe" });
      return;
    }
    if (req.body.email === ADMIN_EMAIL) {

}
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userRepository.create({
      name,
      email,
      password: hashedPassword,
      status: "active",
      reference: Date.now().toString(),
    });

    if (!newUser) {
      res.status(500).json({ message: "Não foi possível criar" });
      return;
    }

    res.json({ message: "Usuário criado com sucesso" });
  } catch (error) {
    res.status(500).json({ message: "Ocorreu um erro, tente novamente mais tarde" });
  }
};

const authUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "Email and password is required" });
      return;
    }

    const user = await userRepository.findByEmail(email);
    if (!user) {
      res.status(400).json({ message: "Email ou senha inválidos" });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      res.status(400).json({ message: "Email ou senha inválidos" });
      return;
    }

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || "default_secret", {
      expiresIn: "1h",
    });

    const isAdmin = user.email === ADMIN_EMAIL;

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        token: user.token,
      },
      isAdmin,
    });
  } catch (error) {
    res.status(500).json({ message: "Ocorreu um erro, tente novamente mais tarde" });
  }
};

const getUser = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ message: "Usuário não autenticado" });
    return;
  }

  res.json({ user: req.user });
};

const destroyUser = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuário não autenticado" });
      return;
    }

    const destroyed = await userRepository.destroy(req.user.id);
    if (!destroyed) {
      res.status(400).json({ message: "Não foi possível deletar o usuário" });
      return;
    }

    res.status(200).json({ message: "Usuário deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ message: "Ocorreu um erro, tente novamente mais tarde" });
  }
};

const updateUser = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuário não autenticado" });
      return;
    }

    const updated = await userRepository.update(req.body, req.user.id);
    if (!updated) {
      res.status(400).json({ message: "Não foi possível atualizar o usuário" });
      return;
    }

    res.status(200).json({ message: "Usuário atualizado com sucesso" });
  } catch (error) {
    res.status(500).json({ message: "Ocorreu um erro, tente novamente mais tarde" });
  }
};

const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await userRepository.findAll();
    res.json({ total: users.length, users });
  } catch (error) {
    res.status(500).json({ message: "Houve um erro interno" });
  }
};

const getUserAdmin = async (req: Request, res: Response): Promise<void> => {
  try {
    const email = req.params.email;
    const user = await userRepository.findByEmail(email);
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: "Houve um erro interno" });
  }
};

export default {
  createUser,
  authUser,
  getUser,
  destroyUser,
  updateUser,
  getUsers,
  getUserAdmin,
};