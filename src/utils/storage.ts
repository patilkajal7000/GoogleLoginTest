import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';

const TOKEN_KEY = 'app_token_v1';
const USER_KEY = 'app_user_v1';

/**
 * Save token securely (encrypted) + user data locally
 */
export const saveAuth = async (token: string, user: object) => {
  try {
    console.log('🔐 Saving auth token...');
    // Save encrypted token in Keychain
    await Keychain.setGenericPassword(TOKEN_KEY, token, {
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
    });

    // Save user data (non-sensitive) in AsyncStorage
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (error) {
    console.error('❌ Error saving auth:', error);
  }
};

/**
 * Clear token and user data on logout
 */
export const clearAuth = async () => {
  try {
    await Keychain.resetGenericPassword();
    await AsyncStorage.removeItem(USER_KEY);
  } catch (error) {
    console.error('❌ Error clearing auth:', error);
  }
};

/**
 * Load token (from Keychain) + user (from AsyncStorage)
 */
export const loadAuth = async (): Promise<{ token: string | null; user: any | null }> => {
  try {
    const creds = await Keychain.getGenericPassword();
    const userStr = await AsyncStorage.getItem(USER_KEY);

    const token = creds?.password ?? null;
    const user = userStr ? JSON.parse(userStr) : null;

    return { token, user };
  } catch (error) {
    console.error('❌ Error loading auth:', error);
    return { token: null, user: null };
  }
};