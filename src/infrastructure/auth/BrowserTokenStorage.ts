import type { TokenStorage } from '@/application/ports/TokenStorage'

export class BrowserTokenStorage implements TokenStorage {
  private readonly storageKey: string

  constructor(storageKey: string) {
    this.storageKey = storageKey
  }

  read(): string | null {
    return window.localStorage.getItem(this.storageKey)
  }

  write(accessToken: string): void {
    window.localStorage.setItem(this.storageKey, accessToken)
  }

  clear(): void {
    window.localStorage.removeItem(this.storageKey)
  }
}
