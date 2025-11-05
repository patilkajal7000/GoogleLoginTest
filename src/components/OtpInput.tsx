import React, { useRef, useEffect } from 'react';
import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';

type Props = {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  autoFocus?: boolean;
};

const OtpInput: React.FC<Props> = ({ value, onChange, length = 6, autoFocus = true }) => {
  const refs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    if (autoFocus) {
      refs.current[0]?.focus();
    }
  }, [autoFocus]);

  const onKeyPress = (e: any, idx: number) => {
    if (e.nativeEvent.key === 'Backspace' && value[idx - 1]) {
      // handled in onChangeText below
    }
  };

  const onChangeText = (text: string, idx: number) => {
    // guard: only digits
    const sanitized = text.replace(/\D/g, '');
    let chars = (value || '').split('');
    if (sanitized.length === 0) {
      chars[idx] = '';
      onChange(chars.join('').slice(0, length));
      if (idx > 0) refs.current[idx - 1]?.focus();
      return;
    }
    // If user pasted multiple digits
    const incoming = sanitized.split('');
    let pos = idx;
    incoming.forEach((ch) => {
      chars[pos] = ch;
      pos += 1;
    });
    onChange(chars.join('').slice(0, length));
    if (pos < length) {
      refs.current[pos]?.focus();
    } else {
      refs.current[length - 1]?.blur();
    }
  };

  const cells = [];
  const digits = (value || '').padEnd(length, '').slice(0, length).split('');

  for (let i = 0; i < length; i++) {
    cells.push(
      <TextInput
        key={i}
        ref={(r) => (refs.current[i] = r)}
        value={digits[i]}
        onChangeText={(t) => onChangeText(t, i)}
        onKeyPress={(e) => onKeyPress(e, i)}
        keyboardType="number-pad"
        maxLength={length}
        style={styles.cell}
        accessible
        accessibilityLabel={`OTP digit ${i + 1}`}
        returnKeyType="done"
      />
    );
  }

  return <View style={styles.row}>{cells}</View>;
};

export default React.memo(OtpInput);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 12 },
  cell: {
    borderWidth: 1,
    borderColor: '#ccc',
    width: 44,
    height: 52,
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 20,
  },
});