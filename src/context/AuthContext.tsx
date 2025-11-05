import React, { createContext, useCallback, useEffect, useState, useMemo } from 'react';
import { User } from '../types/auth';
import * as storage from '../utils/storage';
import {mockApi} from '../api/mockApi';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

type AuthContextType = {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  signOut: () => Promise<void>;
  sendOtpTo: (identifier: string) => Promise<{ resendAfter: number }>;
  verifyOtpCode: (identifier: string, code: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const { token: t, user: u } = await storage.loadAuth();
        if (t && u) {
          setToken(t);
          setUser(u);
        }
      } catch (e) {
        console.warn('Failed to load auth', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const sendOtpTo = useCallback(async (identifier: string) => {
    setError(null);
    try {
      const res = await mockApi.sendOtp(identifier);
      return { resendAfter: res.resendAfter };
    } catch (e: any) {
      setError(e.message || 'Failed to send OTP');
      throw e;
    }
  }, []);

  const verifyOtpCode = useCallback(async (identifier: string, code: string) => {
    setError(null);
    try {
      const res = await mockApi.verifyOtp(identifier, code);
      setToken(res.token);
      setUser(res.user);
      await storage.saveAuth(res.token, res.user);
    } catch (e: any) {
      setError(e.message ?? 'OTP verify failed');
      throw e;
    }
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setError(null);
    try {
    //   const res = await mockApi.googleLogin();
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      const res = await GoogleSignin.signIn();
      if(res.type==='success')
      {
   
console.log("res.data.user>>",res.data.user)
 setToken(res.data.idToken);
      setUser(res.data.user);
      await storage.saveAuth(res.data.idToken, res.data.user);
      }
     
    } catch (e: any) {
      setError(e.message ?? 'Google sign-in failed');
      throw e;
    }
  }, []);

  const signOut = useCallback(async () => {
    setToken(null);
    setUser(null);
    await storage.clearAuth();
  }, []);

  const value = useMemo(
    () => ({ isAuthenticated: !!token, user, token, loading, error, signOut, sendOtpTo, verifyOtpCode, signInWithGoogle }),
    [token, user, loading, error, signOut, sendOtpTo, verifyOtpCode, signInWithGoogle]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};