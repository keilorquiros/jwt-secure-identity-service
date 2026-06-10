import jwt from "jsonwebtoken";
import { envs } from "./envs";

const JWT_SEED = envs.JWT_SEED;

export class JwtService {
  static async generateToken(payload: any, duration: string = "15m") {
    return new Promise<string | null>((resolve) => {
      // Usamos "as any" en expiresIn para saltar la restricción estricta de StringValue
      jwt.sign(
        payload,
        JWT_SEED,
        { expiresIn: duration as any },
        (err, token) => {
          if (err) return resolve(null);
          resolve(token!);
        },
      );
    });
  }

  static validateToken<T>(token: string): Promise<T | null> {
    return new Promise((resolve) => {
      jwt.verify(token, JWT_SEED, (err, decoded) => {
        if (err) return resolve(null);

        resolve(decoded as T);
      });
    });
  }
}
