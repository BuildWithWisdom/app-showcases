import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { DatingTheme } from '../constants/theme';

interface TopSegmentHeaderProps {
  activeSegment: 'Matches' | 'ForYou';
  onSegmentChange: (segment: 'Matches' | 'ForYou') => void;
}

export function TopSegmentHeader({ activeSegment, onSegmentChange }: TopSegmentHeaderProps) {
  return (
    <View style={styles.container}>
      {/* Matches Segment */}
      <TouchableOpacity 
        style={styles.segment} 
        onPress={() => onSegmentChange('Matches')}
        activeOpacity={0.7}
      >
        <Text style={[styles.text, activeSegment === 'Matches' && styles.textActive]}>
          Matches
        </Text>
        {activeSegment === 'Matches' && <View style={styles.indicator} />}
      </TouchableOpacity>

      {/* For You Segment */}
      <TouchableOpacity 
        style={styles.segment} 
        onPress={() => onSegmentChange('ForYou')}
        activeOpacity={0.7}
      >
        <Text style={[styles.text, activeSegment === 'ForYou' && styles.textActive]}>
          For you
        </Text>
        {activeSegment === 'ForYou' && <View style={styles.indicator} />}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: DatingTheme.spacing.md,
    gap: DatingTheme.spacing.xl,
  },
  segment: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingBottom: DatingTheme.spacing.sm,
  },
  text: {
    fontSize: 20,
    color: DatingTheme.colors.textMuted,
    fontWeight: '500',
  },
  textActive: {
    color: DatingTheme.colors.text,
    fontWeight: 'bold',
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 3,
    backgroundColor: DatingTheme.colors.text,
    borderRadius: DatingTheme.borderRadius.round,
  },
});
