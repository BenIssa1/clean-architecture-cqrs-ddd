export const TOKEN_SERVICE_PORT = 'TOKEN_SERVICE_PORT';

export interface TokenPayload {
  sub: string;
  email: string;
  username: string;
}

export interface TokenServicePort {
  generateToken(payload: TokenPayload): string;
  verifyToken(token: string): TokenPayload;
}
