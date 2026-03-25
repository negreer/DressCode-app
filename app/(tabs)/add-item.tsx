import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { categories } from '@/constants/mockData';
import { fonts, radii } from '@/constants/theme';

export default function AddItemScreen() {
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const [title, setTitle] = useState('');

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={[styles.screenTitle, { color: c.text, fontFamily: fonts.displaySemibold }]}>List an item</Text>
        <Text style={[styles.label, { color: c.textSecondary }]}>Photos</Text>
        <View style={styles.photoGrid}>
          {[0, 1, 2, 3, 4].map((i) => (
            <View
              key={i}
              style={[
                styles.photoSlot,
                { borderColor: c.border, backgroundColor: c.backgroundSecondary, borderRadius: radii.card },
              ]}
            />
          ))}
        </View>
        <Text style={[styles.label, { color: c.textSecondary }]}>Title</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. black going-out top"
          placeholderTextColor={c.tabIconDefault}
          style={[styles.input, { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input }]}
        />
        <Text style={[styles.label, { color: c.textSecondary }]}>Category</Text>
        <Text
          style={[
            styles.dropdown,
            { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input },
          ]}>
          {categories[0]}
        </Text>
        <Text style={[styles.label, { color: c.textSecondary }]}>Size</Text>
        <Text
          style={[
            styles.dropdown,
            { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input },
          ]}>
          Select size
        </Text>
        <Text style={[styles.label, { color: c.textSecondary }]}>Condition</Text>
        <Text
          style={[
            styles.dropdown,
            { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input },
          ]}>
          Like new
        </Text>
        <Text style={[styles.label, { color: c.textSecondary }]}>Description</Text>
        <TextInput
          multiline
          placeholder="Fit notes, fabric, how you’d style it…"
          placeholderTextColor={c.tabIconDefault}
          style={[
            styles.input,
            styles.multiline,
            { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input },
          ]}
        />
        <Text style={[styles.label, { color: c.textSecondary }]}>Price (or free)</Text>
        <TextInput
          placeholder="$15 or 0 for free"
          placeholderTextColor={c.tabIconDefault}
          keyboardType="decimal-pad"
          style={[styles.input, { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input }]}
        />
        <PrimaryButton label="Post it" style={styles.publish} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 26, marginBottom: 24, marginTop: 8 },
  label: { fontSize: 13, marginBottom: 6, marginTop: 14, fontFamily: fonts.sansMedium },
  photoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  photoSlot: {
    width: '30%',
    aspectRatio: 1,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  input: {
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  multiline: { minHeight: 100, textAlignVertical: 'top' },
  dropdown: {
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
  },
  publish: { marginTop: 32 },
});
