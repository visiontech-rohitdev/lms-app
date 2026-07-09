import { Platform } from 'react-native';
import { createMMKV } from 'react-native-mmkv';

let storageInstance: any;

if (Platform.OS === 'web') {
  const map = new Map<string, any>();
  storageInstance = {
    set: (key: string, value: any) => map.set(key, value),
    getString: (key: string) => map.get(key),
    getNumber: (key: string) => map.get(key),
    getBoolean: (key: string) => map.get(key),
    remove: (key: string) => map.delete(key),
    clearAll: () => map.clear(),
    contains: (key: string) => map.has(key),
  };
} else {
  storageInstance = createMMKV();
}

export const storage = storageInstance;
