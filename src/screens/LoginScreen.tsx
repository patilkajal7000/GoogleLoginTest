import React from 'react';
import { View, Text, TextInput, StyleSheet, Platform } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AuthStack';
import AppButton from '../components/AppButton';
import { useLogin } from '../hooks/useLogin';

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'Login'>;
};

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const {
    identifier,
    setIdentifier,
    error,
    loading,
    loadingGoogle,
    onSendOtp,
    onGoogle,
  } = useLogin(navigation);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome In Fountane App</Text>

      <TextInput
        accessibilityLabel="email-or-phone"
        placeholder="Email or phone"
        value={identifier}
        onChangeText={setIdentifier}
        style={styles.input}
        keyboardType={Platform.OS === 'ios' ? 'email-address' : 'default'}
        autoCapitalize="none"
        returnKeyType="done"
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <AppButton
        label={loading ? 'Sending...' : 'Login with Email/Phone & OTP'}
        loading={loading}
        onPress={onSendOtp}
        accessibilityLabel="Login with email or phone"
      />

      <Text style={{ marginVertical: 10, color: '#666', alignSelf: 'center' }}>OR</Text>

      <AppButton
        label={loadingGoogle ? 'Processing...' : 'Continue with Google'}
        loading={loadingGoogle}
        onPress={onGoogle}
        type="google"
        accessibilityLabel="Login with Google"
      />
    </View>
  );
};

export default React.memo(LoginScreen);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 28, marginBottom: 20, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8 },
  error: { color: 'red', paddingVertical: 10 },
});