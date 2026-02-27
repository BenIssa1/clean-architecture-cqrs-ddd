export const PASSWORD_HASHER_PORT = 'PASSWORD_HASHER_PORT';

export interface PasswordHasherPort {
  hash(plain: string): Promise<string>;
  compare(plain: string, hash: string): Promise<boolean>;
}
