export interface IJwtPayload {
    id: string;
    name: string;
    email: string;
    organizacion: string;
    role: 'user' | 'admin'; //Añadimos rol al payload del jwt (jwt = header.payload.signature)
}
