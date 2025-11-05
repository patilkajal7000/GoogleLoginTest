import { useState, useCallback, useContext } from 'react';
import { Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AuthStack';

const isValidEmail = (s: string) => /\S+@\S+\.\S+/.test(s);
const isValidPhone = (s: string) => /^\d{7,15}$/.test(s);

export const useLogin = (navigation: StackNavigationProp<RootStackParamList, 'Login'>) => {
  const ctx = useContext(AuthContext)!;
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);

  const onSendOtp = useCallback(async () => {
    const trimmed = identifier.trim();
    if (!isValidEmail(trimmed) && !isValidPhone(trimmed)) {
      setError('Enter a valid email or phone number.');
      return;
    }
    setLoading(true);
    try {
      await ctx.sendOtpTo(trimmed);
      setError('');
      navigation.navigate('OTP', { identifier: trimmed });
    } catch (e: any) {
      setError(e.message || 'Failed to send OTP');
      Alert.alert('Error', e.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  }, [identifier, ctx, navigation]);

  const onGoogle = useCallback(async () => {
    setLoadingGoogle(true);
    try {
      await ctx.signInWithGoogle();
    } catch (e: any) {
      if (e.isCancel) {
        Alert.alert('Cancelled', 'Google sign-in cancelled.');
      } else {
        Alert.alert('Error', e.message || 'Google sign-in failed.');
      }
    } finally {
      setLoadingGoogle(false);
    }
  }, [ctx]);

  return {
    identifier,
    setIdentifier,
    error,
    loading,
    loadingGoogle,
    onSendOtp,
    onGoogle,
  };
};