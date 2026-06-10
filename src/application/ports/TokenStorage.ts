export interface TokenStorage {
  read(): string | null
  write(accessToken: string): void
  clear(): void
}
