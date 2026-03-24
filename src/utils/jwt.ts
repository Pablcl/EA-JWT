import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { config } from "../config/config";
import { IJwtPayload } from "../models/JwtPayload";


//Esta función recibe los datos del usuario y genera un token con payload. Luego se firma y clave secreta.
export const generateAccessToken = (userId: string, name: string, email: string, organizacion: mongoose.Types.ObjectId | string, role: 'user' | 'admin') => {
    const payload: IJwtPayload = { id: userId, name, email, organizacion: String(organizacion), role };
    return jwt.sign(
        payload,
        config.jwt.accessSecret,
        { expiresIn: config.jwt.accessExpiresIn as jwt.SignOptions["expiresIn"] }
    );
};

//Esta sirve para generar el refresh token, que es un token que se utiliza para obtener un nuevo access token cuando este expira
export const generateRefreshToken = (userId: string, name: string, email: string, organizacion: mongoose.Types.ObjectId | string, role: 'user' | 'admin') => {
    const payload: IJwtPayload = { id: userId, name, email, organizacion: String(organizacion), role };
    return jwt.sign(
        payload,
        config.jwt.refreshSecret,
        { expiresIn: config.jwt.refreshExpiresIn as jwt.SignOptions["expiresIn"] }
    );
};

export const verifyAccessToken = (token: string) => {
    return jwt.verify(token, config.jwt.accessSecret) as IJwtPayload;
};

export const verifyRefreshToken = (token: string) => {
    return jwt.verify(token, config.jwt.refreshSecret) as IJwtPayload;
};