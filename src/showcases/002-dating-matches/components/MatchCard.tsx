import React, { useCallback } from 'react';
import { View, Text, StyleSheet, Pressable, LayoutChangeEvent } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  interpolate,
  Extrapolation,
  SharedValue,
  FadeInDown,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { DatingTheme } from '../constants/theme';

export interface MatchData {
  id: string;
  name: string;
  age: number;
  profession: string;
  matchPercentage: number;
  color: string;
  height: number;
  image: any;
}

interface MatchCardProps {
  match: MatchData;
  index: number;
  scrollY: SharedValue<number>;
  listHeight: SharedValue<number>;
  onPress: (match: MatchData) => void;
}

export function MatchCard({ match, index, scrollY, listHeight, onPress }: MatchCardProps) {
  const cardContentY = useSharedValue(0);

  const onLayout = useCallback(
    (e: LayoutChangeEvent) => {
      cardContentY.value = e.nativeEvent.layout.y;
    },
    [cardContentY],
  );

  const animatedCardStyle = useAnimatedStyle(() => {
    const cardTopInViewport = cardContentY.value - scrollY.value;
    const cardCenterInViewport = cardTopInViewport + match.height / 2;
    const listCenter = listHeight.value / 2;
    const distanceFromCenter = Math.abs(cardCenterInViewport - listCenter);

    const scale = interpolate(
      distanceFromCenter,
      [0, listCenter * 0.4, listHeight.value],
      [1.06, 1.0, 0.92],
      Extrapolation.CLAMP,
    );

    const opacity = interpolate(
      distanceFromCenter,
      [0, listHeight.value * 0.8],
      [1, 0.7],
      Extrapolation.CLAMP,
    );

    return { transform: [{ scale }], opacity };
  });

  const handlePress = () => {
    onPress(match);
  };

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 100)
        .duration(550)
        .easing(Easing.out(Easing.cubic))}
      onLayout={onLayout}
    >
      <Animated.View style={animatedCardStyle}>
        <Pressable style={[styles.container, { height: match.height }]} onPress={handlePress}>
          <Image
            source={match.image}
            style={StyleSheet.absoluteFillObject}
            contentFit="cover"
          />

          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.4)']}
            style={styles.gradientOverlay}
            start={{ x: 0, y: 0.6 }}
            end={{ x: 0, y: 1 }}
          />

          <View style={styles.badgeContainer}>
            <Ionicons name="heart" size={14} color={DatingTheme.colors.text} />
            <Text style={styles.badgeText}>{match.matchPercentage}% match</Text>
          </View>

          <View style={styles.detailsContainer}>
            <Text style={styles.nameText}>
              {match.name}, {match.age}
            </Text>
            <Text style={styles.professionText}>{match.profession}</Text>
          </View>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: DatingTheme.borderRadius.lg,
    overflow: 'hidden',
    marginBottom: DatingTheme.spacing.md,
    marginHorizontal: DatingTheme.spacing.sm,
    position: 'relative',
    boxShadow: '0 8px 24px rgba(110, 39, 105, 0.35)',
  },
  gradientOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '55%',
  },
  badgeContainer: {
    position: 'absolute',
    top: DatingTheme.spacing.sm,
    right: DatingTheme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: DatingTheme.colors.badge,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: DatingTheme.borderRadius.round,
    gap: 4,
    boxShadow: '0 2px 10px rgba(217, 70, 239, 0.5)',
  },
  badgeText: {
    color: DatingTheme.colors.text,
    fontSize: 12,
    fontWeight: '700',
  },
  detailsContainer: {
    position: 'absolute',
    bottom: DatingTheme.spacing.md,
    left: DatingTheme.spacing.md,
    right: DatingTheme.spacing.md,
  },
  nameText: {
    color: DatingTheme.colors.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  professionText: {
    color: DatingTheme.colors.textMuted,
    fontSize: 14,
  },
});
