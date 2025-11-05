import React, { useEffect } from 'react';
import { SafeAreaView } from 'react-native';
import { AuthProvider } from './context/AuthContext';
import { AppNavigator } from './navigation/AuthStack';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

import {  GOOGLE_WEB_CLIENT_ID } from '@env';
import 'react-native-gesture-handler';
const App = () => {
 useEffect(() => {
    GoogleSignin.configure({
      webClientId: GOOGLE_WEB_CLIENT_ID,
      offlineAccess: true,
    });
  }, []);
  return (
    <AuthProvider>
      <SafeAreaView style={{ flex: 1 }}>
       
        <AppNavigator />
      </SafeAreaView>
    </AuthProvider>
  );
};

export default App;