import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts, radii } from '@/constants/theme';

export default function ForgotPasswordScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const [email, setEmail] = useState('');

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['bottom']}>
      <View style={styles.pad}>
        <Text style={[styles.copy, { color: c.textSecondary, fontFamily: fonts.sans }]}>
          No stress — drop your email and we’ll send a reset link when auth is hooked up.
        </Text>
        <Text style={[styles.label, { color: c.textSecondary }]}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={[styles.input, { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input }]}
        />
        <PrimaryButton label="Send reset link" onPress={() => router.back()} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  pad: { paddingHorizontal: 20, paddingTop: 16 },
  copy: { fontSize: 15, lineHeight: 22, marginBottom: 24 },
  label: { fontSize: 13, marginBottom: 6, fontFamily: fonts.sansMedium },
  input: { borderWidth: 1, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16, marginBottom: 24 },
});
