import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { DatingTheme } from '../constants/theme';
import { DUMMY_MATCHES, DUMMY_SWIPE_CARDS } from '../constants/mockData';

const SCREEN_HEIGHT = Dimensions.get('window').height;

interface ProfileDetailScreenProps {
  matchId: string;
}

export default function ProfileDetailScreen({ matchId }: ProfileDetailScreenProps) {
  const router = useRouter();
  const match = DUMMY_MATCHES.find((item) => item.id === matchId) || DUMMY_SWIPE_CARDS.find((item) => item.id === matchId);
  
  // Start the screen completely off-screen at the bottom
  const translateY = useSharedValue(SCREEN_HEIGHT);

  useEffect(() => {
    // Component mounted, start the entrance animation (slide up)
    translateY.value = withTiming(0, {
      duration: 400,
      easing: Easing.out(Easing.cubic),
    });
  }, []);

  if (!match) return null;

  const interestTags = ['Design', 'Travel', 'Photography', 'Music', 'Coffee'];

  const goBack = () => router.back();

  const handleBack = () => {
    // Start the exit animation (slide down)
    translateY.value = withTiming(
      SCREEN_HEIGHT,
      { duration: 350, easing: Easing.in(Easing.cubic) },
      (finished) => {
        if (finished) {
          // Only trigger the navigation pop AFTER the animation has fully finished
          runOnJS(goBack)();
        }
      },
    );
  };

  const slideStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.container, slideStyle]}>
      <View style={[styles.heroContainer]}>
        <Image
          source={match.image}
          style={StyleSheet.absoluteFillObject}
          contentFit="cover"
        />
        <SafeAreaView edges={['top']} style={styles.headerControls}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={24} color={DatingTheme.colors.text} />
          </TouchableOpacity>

          <View style={styles.badgeContainer}>
            <Ionicons name="heart" size={14} color={DatingTheme.colors.text} />
            <Text style={styles.badgeText}>{'matchPercentage' in match ? match.matchPercentage : 92}% match</Text>
          </View>
        </SafeAreaView>

        <LinearGradient
          colors={['transparent', 'rgba(10,10,10,0.95)']}
          style={styles.heroGradient}
          start={{ x: 0, y: 0.4 }}
          end={{ x: 0, y: 1 }}
        />

        <View style={styles.heroNameContainer}>
          <Text style={styles.heroName}>{match.name}, {match.age}</Text>
          <Text style={styles.heroProfession}>{match.profession}</Text>
        </View>
      </View>

      <ScrollView
        style={styles.detailScrollView}
        contentContainerStyle={styles.detailContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.actionButtonSecondary}
            activeOpacity={0.8}
          >
            <Ionicons name="close" size={32} color={DatingTheme.colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButtonPrimaryWrapper}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#D946EF', '#E91E63']} // Vibrant magenta to pink
              style={styles.actionButtonPrimary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="flash" size={36} color={DatingTheme.colors.text} />
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButtonSecondary}
            activeOpacity={0.8}
          >
            <Ionicons name="heart" size={32} color={DatingTheme.colors.badge} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.sectionBody}>
            Passionate {match.profession.toLowerCase()} based in New York. I love exploring new
            cultures, great food, and weekend hikes. Looking for someone to share adventures with.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Interests</Text>
          <View style={styles.tagsRow}>
            {interestTags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DatingTheme.colors.backgroundBottom,
  },
  heroContainer: {
    height: 420,
    position: 'relative',
    justifyContent: 'flex-end',
  },
  heroGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
  },
  headerControls: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: DatingTheme.spacing.md,
    zIndex: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: DatingTheme.colors.badge,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: DatingTheme.borderRadius.round,
    gap: 4,
    boxShadow: '0 2px 10px rgba(217, 70, 239, 0.5)',
  },
  badgeText: {
    color: DatingTheme.colors.text,
    fontSize: 13,
    fontWeight: '700',
  },
  heroNameContainer: {
    paddingHorizontal: DatingTheme.spacing.lg,
    paddingBottom: DatingTheme.spacing.lg,
  },
  heroName: {
    color: DatingTheme.colors.text,
    fontSize: 30,
    fontWeight: 'bold',
  },
  heroProfession: {
    color: DatingTheme.colors.textMuted,
    fontSize: 16,
    marginTop: 4,
  },
  detailScrollView: {
    flex: 1,
  },
  detailContent: {
    paddingHorizontal: DatingTheme.spacing.lg,
    paddingTop: DatingTheme.spacing.lg,
    paddingBottom: DatingTheme.spacing.xl,
    gap: DatingTheme.spacing.lg,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: DatingTheme.spacing.xl,
  },
  actionButtonSecondary: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: DatingTheme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A2A2A',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
  },
  actionButtonPrimaryWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    boxShadow: '0 4px 10px rgba(217, 70, 239, 0.2)', // Outer glow reduced
  },
  actionButtonPrimary: {
    flex: 1,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    gap: DatingTheme.spacing.sm,
  },
  sectionTitle: {
    color: DatingTheme.colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  sectionBody: {
    color: DatingTheme.colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: DatingTheme.spacing.sm,
  },
  tag: {
    backgroundColor: DatingTheme.colors.surface,
    paddingHorizontal: DatingTheme.spacing.md,
    paddingVertical: DatingTheme.spacing.xs,
    borderRadius: DatingTheme.borderRadius.round,
    borderWidth: 1,
    borderColor: DatingTheme.colors.badge + '60',
  },
  tagText: {
    color: DatingTheme.colors.textMuted,
    fontSize: 13,
    fontWeight: '500',
  },
});
