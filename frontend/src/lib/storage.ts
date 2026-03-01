/**
 * Local Storage Service
 * 浏览器本地存储的唯一接口
 */

export interface IStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  clear(): void;
}

class StorageAdapter implements IStorage {
  private storage: Storage;

  constructor(storage: Storage) {
    this.storage = storage;
  }

  getItem(key: string): string | null {
    try {
      return this.storage.getItem(key);
    } catch (e) {
      console.warn(`Failed to get item from storage: ${key}`, e);
      return null;
    }
  }

  setItem(key: string, value: string): void {
    try {
      this.storage.setItem(key, value);
    } catch (e) {
      console.warn(`Failed to set item in storage: ${key}`, e);
    }
  }

  removeItem(key: string): void {
    try {
      this.storage.removeItem(key);
    } catch (e) {
      console.warn(`Failed to remove item from storage: ${key}`, e);
    }
  }

  clear(): void {
    try {
      this.storage.clear();
    } catch (e) {
      console.warn('Failed to clear storage', e);
    }
  }
}

/**
 * 为浏览器环境和服务器环境提供存储抽象
 */
export function createStorage(): IStorage {
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    return new StorageAdapter(window.localStorage);
  }

  // 服务器端环境提供一个虚拟操作对象
  return {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
    clear: () => {},
  };
}

export const storage = createStorage();
