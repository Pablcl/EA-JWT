import { Request, Response, NextFunction } from "express";
import { AuthRequest } from "./auth";




export const authorizeRoles = (roles: ('user' | 'admin')[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    //comprobar que el usuario ya está autenticado antes de comprobar el rol
    if (!req.user) {
      return res.status(401).json({ message: "No autenticado" });
    }

    //Si el rol del token no está entre los permitidos, denegar
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "No autorizado por rol" });
    }

    next();
  };
};