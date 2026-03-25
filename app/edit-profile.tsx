import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { brand, fonts, radii } from '@/constants/theme';

export default function EditProfileScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const [name, setName] = useState('Your name');
  const [bio, setBio] = useState('Short bio.');

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={[styles.photo, { backgroundColor: brand.border }]} />
        <Text style={[styles.label, { color: c.textSecondary }]}>Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          style={[styles.input, { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input }]}
        />
        <Text style={[styles.label, { color: c.textSecondary }]}>Bio</Text>
        <TextInput
          value={bio}
          onChangeText={setBio}
          multiline
          style={[
            styles.input,
            styles.multiline,
            { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input },
          ]}
        />
        <PrimaryButton label="Save" onPress={() => router.back()} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  photo: { width: 100, height: 100, borderRadius: 50, alignSelf: 'center', marginVertical: 16 },
  label: { fontSize: 13, marginBottom: 6, marginTop: 14, fontFamily: fonts.sansMedium },
  input: { borderWidth: 1, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  multiline: { minHeight: 100, textAlignVertical: 'top' },
});
