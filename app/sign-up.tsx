import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts, radii } from '@/constants/theme';

export default function SignUpScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={[styles.label, { color: c.textSecondary }]}>Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          style={[styles.input, { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input }]}
        />
        <Text style={[styles.label, { color: c.textSecondary }]}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={[styles.input, { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input }]}
        />
        <Text style={[styles.label, { color: c.textSecondary }]}>Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={[styles.input, { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input }]}
        />
        <Text style={[styles.hint, { color: c.textSecondary, fontFamily: fonts.sansLight }]}>
          Add a profile pic later — we’ll wire uploads soon.
        </Text>
        <PrimaryButton label="Join Dresscode" onPress={() => router.replace('/')} />
        <Pressable style={styles.footer} onPress={() => router.push('/log-in')}>
          <Text style={[styles.footerText, { color: c.textSecondary, fontFamily: fonts.sans }]}>
            Already have an account? Log in
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 },
  label: { fontSize: 13, marginBottom: 6, marginTop: 14, fontFamily: fonts.sansMedium },
  input: { borderWidth: 1, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  hint: { fontSize: 13, marginTop: 12, marginBottom: 24, lineHeight: 18 },
  footer: { marginTop: 20, alignItems: 'center' },
  footerText: { fontSize: 15 },
});
