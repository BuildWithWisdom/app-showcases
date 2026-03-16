import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';
import { ShowcaseCard } from '../src/core/components/ShowcaseCard';
import { theme } from '../src/core/constants/theme';

// Temporary dummy data until more showcases are added
const SHOWCASES = [
  {
    id: '001',
    title: 'Dummy Architecture Tab',
    description: 'A blank screen to verify that the isolated architecture routing works properly.',
    route: '/(showcases)/001-dummy',
    date: 'Mar 16, 2026',
  },
  {
    id: '002',
    title: 'Dating App Matches',
    description: 'A dark-themed dating profiles grid with FlashList masonry layout and high-end Reanimated micro-interactions.',
    route: '/(showcases)/002-dating-matches',
    date: 'Mar 16, 2026',
  },
];

export default function GalleryScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>App Showcases</Text>
        <Text style={styles.subtitle}>2x Weekly UI/UX Explorations</Text>
      </View>

      <FlashList
        data={SHOWCASES}
        renderItem={({ item }) => <ShowcaseCard {...item} />}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.textDim,
  },
  listContent: {
    paddingBottom: theme.spacing.xl,
    paddingTop: theme.spacing.md,
  },
});
