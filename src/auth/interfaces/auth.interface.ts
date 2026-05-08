export interface TokenPayload {
  sub: number;
  email: string;
}

export interface TokenPair {
  access_token: string;
  refresh_token: string;
}
