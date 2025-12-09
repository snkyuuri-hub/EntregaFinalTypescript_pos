import { Request, Response, NextFunction } from "express";
import User from "../model/user/User";

interface AuthenticatedUser {
  id: number;
  name: string;
  email: string;
  token: string;
}

declare module "express-serve-static-core" {
  interface Request {
    user?: AuthenticatedUser;
  }
}

const auth = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  const xApiKey = req.headers["x-api-key"] as string | undefined;

  if (!xApiKey) {
    res.status(401).json({ message: "Você precisa passar o x-api-key" });
    return;
  }

  try {
    const user = await User.findOne({ where: { token: xApiKey } });

    if (!user) {
      res.status(401).json({ message: "Você não está autorizado" });
      return;
    }

  
    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      token: user.token,
    };

    next();
  } catch (error) {
    console.error("Erro no middleware de auth:", error);
    res.status(500).json({ message: "Erro interno no servidor" });
  }
};

export default auth;