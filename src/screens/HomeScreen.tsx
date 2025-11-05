import React, { useContext } from 'react';
import { View, Text, Pressable, StyleSheet, Image } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import AppButton from '../components/AppButton';

const HomeScreen: React.FC = () => {
  const ctx = useContext(AuthContext)!;
  const user = ctx.user;
console.log("user>>>>",user)
  return (
    <View style={styles.container}>
      {user?.avatarUrl ? <Image source={{ uri: user.avatarUrl }} style={styles.avatar} /> : null}
      <Text style={styles.title}>Welcome, {user?.name ?? user?.email ?? user?.phone ?? 'User'}</Text>
      <Text style={styles.subtitle}>{user?.email ?? user?.phone}</Text>

     <AppButton
  label="Logout"
  onPress={ctx.signOut}
  type="primary" 
  accessibilityLabel="Logout from your account"
/>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  avatar: { width: 96, height: 96, borderRadius: 48, marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '600' },
  subtitle: { color: '#666', marginTop: 6,padding:10 },
  logoutBtn: { marginTop: 20, backgroundColor: '#d9534f', padding: 12, borderRadius: 8, paddingHorizontal: 24 },
});