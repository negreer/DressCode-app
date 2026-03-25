import { useLocalSearchParams, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { mockItems } from '@/constants/mockData';
import { fonts, radii } from '@/constants/theme';

export default function EditItemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const scheme = useColorScheme();
  const c = Colors[scheme];
  const item = mockItems.find((x) => x.id === id) ?? mockItems[0];
  const [title, setTitle] = useState(item.title);

  const inputStyle = [
    styles.input,
    { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input },
  ];
  const dropdownStyle = [
    styles.dropdown,
    { color: c.text, borderColor: c.border, fontFamily: fonts.sans, borderRadius: radii.input },
  ];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={[styles.label, { color: c.textSecondary }]}>Photos</Text>
        <View style={styles.photoGrid}>
          {[0, 1, 2].map((i) => (
            <View
              key={i}
              style={[
                styles.photoSlot,
                {
                  borderColor: c.border,
                  backgroundColor: i === 0 ? item.imageColor : c.backgroundSecondary,
                  borderRadius: radii.card,
                },
              ]}
            />
          ))}
        </View>
        <Text style={[styles.label, { color: c.textSecondary }]}>Title</Text>
        <TextInput value={title} onChangeText={setTitle} style={inputStyle} />
        <Text style={[styles.label, { color: c.textSecondary }]}>Category</Text>
        <Text style={dropdownStyle}>{item.category}</Text>
        <Text style={[styles.label, { color: c.textSecondary }]}>Size</Text>
        <Text style={dropdownStyle}>{item.size}</Text>
        <Text style={[styles.label, { color: c.textSecondary }]}>Condition</Text>
        <Text style={dropdownStyle}>{item.condition}</Text>
        <Text style={[styles.label, { color: c.textSecondary }]}>Description</Text>
        <TextInput multiline defaultValue={item.description} style={[inputStyle, styles.multiline]} />
        <Text style={[styles.label, { color: c.textSecondary }]}>Price</Text>
        <TextInput
          defaultValue={item.priceLabel.replace(' / borrow', '').replace('Free', '0')}
          keyboardType="decimal-pad"
          style={inputStyle}
        />
        <PrimaryButton label="Save changes" onPress={() => router.back()} />
        <Pressable onPress={() => router.back()} style={styles.delete}>
          <Text style={[styles.deleteText, { color: c.copper, fontFamily: fonts.sansMedium }]}>Remove listing</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  label: { fontSize: 13, marginBottom: 6, marginTop: 14, fontFamily: fonts.sansMedium },
  photoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  photoSlot: {
    width: '30%',
    aspectRatio: 1,
    borderWidth: 1,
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
  delete: { marginTop: 24, alignItems: 'center', paddingVertical: 12 },
  deleteText: { fontSize: 15 },
});
