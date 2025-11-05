import React, { useState, useEffect, useContext, useCallback } from 'react';
import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AuthStack';
import OtpInput from '../components/OtpInput';
import { AuthContext } from '../context/AuthContext';
import AppButton from '../components/AppButton';

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'OTP'>;
  route: RouteProp<RootStackParamList, 'OTP'>;
};

const OtpInputScreen: React.FC<Props> = ({ navigation, route }) => {
  const identifier = route.params.identifier;
  const ctx = useContext(AuthContext)!;
  const [otp, setOtp] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [attempts, setAttempts] = useState(0);
  const [verifying, setVerifying] = useState(false);
const generatedOTP = "123456";
  useEffect(() => {
    setResendDisabled(true);
    setSecondsLeft(60);
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          setResendDisabled(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  // Simulate auto-fill after 3 seconds (for demo)
  useEffect(() => {
    const timeout = setTimeout(() => {
      setOtp(generatedOTP);
    }, 3000);
    return () => clearTimeout(timeout);
  }, []);
 

  const onVerify = useCallback(async () => {
    if (otp.length !== 6) {
      Alert.alert('Validation', 'Please enter a 6-digit OTP.');
      return;
    }
    setVerifying(true);
    try {
      await ctx.verifyOtpCode(identifier, otp);
      // success — AuthContext saved token -> navigation will show Home
    } catch (e: any) {
      setAttempts((a) => a + 1);
      Alert.alert('OTP Error', e.message || 'Invalid OTP');
    } finally {
      setVerifying(false);
    }
  }, [identifier, otp, ctx]);

  const onResend = useCallback(async () => {
    try {
        setOtp('')
      await ctx.sendOtpTo(identifier);
      setResendDisabled(true);
      setSecondsLeft(60);
      const t = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) {
            clearInterval(t);
            setResendDisabled(false);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } catch (e: any) {
      Alert.alert('Resend Error', e.message || 'Could not resend OTP');
    }
  }, [identifier, ctx]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter the 6-digit code sent to</Text>
      <Text style={styles.identifier}>{identifier}</Text>

      <OtpInput value={otp} onChange={setOtp} />

     <AppButton
  label={verifying ? 'Verifying...' : 'Verify'}
  loading={verifying}
  onPress={onVerify}
  type="primary"
  accessibilityLabel="Verify OTP"
/>
      <View style={{ marginTop: 16, alignItems: 'center' }}>
        <Text>{resendDisabled ? `Resend available in ${secondsLeft}s` : 'Didn’t get it?'}</Text>
        <Pressable disabled={resendDisabled} onPress={onResend} style={[styles.resendBtn, resendDisabled && { opacity: 0.5 }]}>
          <Text style={{ color: '#1f6feb' }}>Resend OTP</Text>
        </Pressable>
      </View>

      {attempts > 0 && <Text style={{ marginTop: 12, color: '#a00' }}>Attempts: {attempts}</Text>}
    </View>
  );
};

export default OtpInputScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 16, color: '#333' },
  identifier: { fontSize: 14, marginTop: 6, color: '#666' },
  verifyButton: { marginTop: 12, backgroundColor: '#1f6feb', padding: 12, borderRadius: 8, alignItems: 'center' },
  resendBtn: { marginTop: 8, padding: 8 },
});