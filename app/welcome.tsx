import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { brand, fonts } from '@/constants/theme';

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: brand.primary }]} edges={['top', 'bottom']}>
      <View style={styles.center}>
        <Text style={[styles.logo, { fontFamily: fonts.display }]}>Dresscode</Text>
        <Text style={[styles.tagline, { fontFamily: fonts.sans }]}>
          Borrow cute fits from people on campus — or list yours and make a little cash.
        </Text>
      </View>
      <View style={styles.actions}>
        <PrimaryButton label="Get started" onPress={() => router.push('/sign-up')} />
        <Pressable style={styles.secondary} onPress={() => router.push('/log-in')}>
          <Text style={[styles.secondaryText, { fontFamily: fonts.sansMedium }]}>I already have an account</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', paddingHorizontal: 28 },
  logo: { color: brand.white, fontSize: 36, textAlign: 'center' },
  tagline: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 17,
    lineHeight: 26,
    textAlign: 'center',
    marginTop: 16,
  },
  actions: { paddingHorizontal: 24, paddingBottom: 28, gap: 8 },
  secondary: { paddingVertical: 14, alignItems: 'center' },
  secondaryText: { color: brand.white, fontSize: 15 },
});
