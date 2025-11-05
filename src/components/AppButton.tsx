import React from 'react';
import { Pressable, Text, ActivityIndicator, StyleSheet, ViewStyle, TextStyle } from 'react-native';

interface AppButtonProps {
  label: string;
  loading?: boolean;
  onPress: () => void;
  type?: 'primary' | 'google';
  accessibilityLabel?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const AppButton: React.FC<AppButtonProps> = ({
  label,
  loading = false,
  onPress,
  type = 'primary',
  accessibilityLabel,
  style,
  textStyle,
}) => {
  const buttonStyle = [
    styles.baseButton,
    type === 'primary' ? styles.primaryButton : styles.googleButton,
    style,
  ];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      disabled={loading}
      onPress={onPress}
      style={({ pressed }) => [
        ...buttonStyle,
        pressed && { opacity: 0.8 },
        loading && { opacity: 0.6 },
      ]}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={[styles.btnText, textStyle]}>{label}</Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  baseButton: {
marginTop:10,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '90%',
    alignSelf: 'center',
  },
  primaryButton: {
    backgroundColor: '#1f6feb',
  },
  googleButton: {
    backgroundColor: '#db4437',
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default AppButton;