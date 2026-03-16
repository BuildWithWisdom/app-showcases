import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Link } from 'expo-router';
import { theme } from '../constants/theme';

interface ShowcaseCardProps {
  id: string;
  title: string;
  description: string;
  route: string;
  date: string;
}

export function ShowcaseCard({ id, title, description, route, date }: ShowcaseCardProps) {
  return (
    <Link href={route as any} asChild>
      <TouchableOpacity activeOpacity={0.8} style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.idBadge}>#{id}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  idBadge: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: '700',
    backgroundColor: `${theme.colors.primary}20`, // 20% opacity
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
    overflow: 'hidden',
  },
  date: {
    color: theme.colors.textDim,
    fontSize: 12,
  },
  title: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: theme.spacing.xs,
  },
  description: {
    color: theme.colors.textDim,
    fontSize: 14,
    lineHeight: 20,
  },
});
