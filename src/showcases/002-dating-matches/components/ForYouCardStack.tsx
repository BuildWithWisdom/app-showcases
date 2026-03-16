import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  Extrapolation,
  runOnJS,
  SharedValue,
  useAnimatedReaction,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { DatingTheme } from '../constants/theme';
import { DUMMY_SWIPE_CARDS, SwipeableCardData } from '../constants/mockData';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;
// Move the card extremely far so rotation never leaves an edge on screen
const EXIT_X = SCREEN_WIDTH * 3;

interface SwipeableCardProps {
  card: SwipeableCardData;
  listIndex: number;
  activeIndexUI: SharedValue<number>;
  globalSwipeX: SharedValue<number>;
  globalTrigger: SharedValue<number>;
  cardsLength: number;
  onSwipeEndJS: () => void;
  onPressCardJS: (id: string) => void;
}

const SwipeableCard = ({
  card,
  listIndex,
  activeIndexUI,
  globalSwipeX,
  globalTrigger,
  cardsLength,
  onSwipeEndJS,
  onPressCardJS,
}: SwipeableCardProps) => {
  const localTranslateX = useSharedValue(0);
  const localTranslateY = useSharedValue(0);

  useAnimatedReaction(
    () => globalTrigger.value,
    (trigger, prevTrigger) => {
      // If we are strictly the active card and a button trigger happened:
      if (trigger !== 0 && trigger !== prevTrigger && listIndex === activeIndexUI.value) {
        const exitX = trigger === 1 ? EXIT_X : -EXIT_X;
        localTranslateX.value = withTiming(exitX, { duration: 300 });
        localTranslateY.value = withTiming(0, { duration: 300 });

        globalSwipeX.value = withTiming(exitX, { duration: 300 }, (finished) => {
          if (finished) {
            activeIndexUI.value += 1;
            globalSwipeX.value = 0;
            runOnJS(onSwipeEndJS)();
          }
        });
        globalTrigger.value = 0;
      }
    }
  );

  const panGesture = Gesture.Pan()
    .onStart(() => {
      if (listIndex !== activeIndexUI.value) return; 
    })
    .onUpdate((event) => {
      if (listIndex !== activeIndexUI.value) return;
      localTranslateX.value = event.translationX;
      localTranslateY.value = event.translationY;
      globalSwipeX.value = event.translationX;
    })
    .onEnd((event) => {
      if (listIndex !== activeIndexUI.value) return;

      const isFastSwipe = Math.abs(event.velocityX) > 800;

      if (Math.abs(event.translationX) > SWIPE_THRESHOLD || isFastSwipe) {
        const exitX = event.translationX > 0 ? EXIT_X : -EXIT_X;
        localTranslateX.value = withTiming(exitX, { duration: 250 });
        localTranslateY.value = withTiming(event.translationY, { duration: 250 });
        globalSwipeX.value = withTiming(exitX, { duration: 250 }, (finished) => {
          if (finished) {
            activeIndexUI.value += 1;
            globalSwipeX.value = 0;
            runOnJS(onSwipeEndJS)();
          }
        });
      } else {
        // Snap back
        localTranslateX.value = withSpring(0);
        localTranslateY.value = withSpring(0);
        globalSwipeX.value = withSpring(0);
      }
    });

  const tapGesture = Gesture.Tap()
    .maxDuration(250)
    .onEnd(() => {
      // Only navigate if it's the active card
      if (listIndex === activeIndexUI.value) {
        runOnJS(onPressCardJS)(card.id);
      }
    });

  const combinedGesture = Gesture.Exclusive(panGesture, tapGesture);

  const cardStyle = useAnimatedStyle(() => {
    const relativeIndex = listIndex - activeIndexUI.value;

    if (relativeIndex < 0) {
      // Already swiped away. Still translating to offscreen limit.
      const rotate = interpolate(localTranslateX.value, [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2], [-10, 0, 10], Extrapolation.CLAMP);
      return {
        transform: [
          { translateX: localTranslateX.value },
          { translateY: localTranslateY.value },
          { rotate: `${rotate}deg` },
        ],
        transformOrigin: 'bottom',
        zIndex: cardsLength - listIndex,
      };
    }

    if (relativeIndex === 0) {
      // 100% active card. Moving fluidly according to the user's pan gesture (local translations).
      const rotate = interpolate(localTranslateX.value, [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2], [-10, 0, 10], Extrapolation.CLAMP);
      return {
        transform: [
          { translateX: localTranslateX.value },
          { translateY: localTranslateY.value },
          { rotate: `${rotate}deg` },
        ],
        transformOrigin: 'bottom',
        zIndex: cardsLength - listIndex,
      };
    }

    // --- The Stacking Effect for Cards Behind ---
    // The user's exact specification:
    // "the bottom cards moves sligtly, I mean slightly to either left or right and it is the up (top) part only, the cards are all straight on the center and bottom"
    // "the cards does not just keeps going up and up and up"
    const absX = Math.abs(globalSwipeX.value);
    
    // Calculate resting geometrical state
    // Card 1 tilts slightly right (+4 deg).
    // Card 2 tilts slightly left (-4 deg).
    // All cards behind Card 2 stay at (-4 deg) completely hidden behind Card 2.
    // They are ALL perfectly anchored to the bottom (Y=0) so the bottoms never move.
    const getTargetGeometry = (relIdx: number) => {
      if (relIdx <= 0) return { rotate: 0 };
      if (relIdx === 1) return { rotate: 2 }; // First card behind leans RIGHT
      return { rotate: -2 }; // Second card (and all others) lean LEFT
    };

    const startPos = getTargetGeometry(relativeIndex);
    const targetPos = getTargetGeometry(relativeIndex - 1);

    const rotate = interpolate(absX, [0, SCREEN_WIDTH], [startPos.rotate, targetPos.rotate], Extrapolation.CLAMP);

    return {
      transform: [
        { rotate: `${rotate}deg` },
      ],
      // This guarantees the absolute bottom-center of the card NEVER moves left or right!
      // The `rotate` will exclusively pivot the top of the card right/left.
      transformOrigin: 'bottom', 
      zIndex: cardsLength - listIndex,
    };
  });

  return (
    <GestureDetector gesture={combinedGesture}>
      <Animated.View style={[styles.card, cardStyle]}>
        <Image
          source={card.image}
          style={StyleSheet.absoluteFillObject}
          contentFit="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.4)']}
          style={styles.cardGradient}
          start={{ x: 0, y: 0.6 }}
          end={{ x: 0, y: 1 }}
        />

        {card.isOnline && (
          <View style={styles.onlinePill}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>Online</Text>
          </View>
        )}

        <View style={styles.cardInfo}>
          <Text style={styles.cardName}>
            {card.name}, {card.age}
          </Text>
          <Text style={styles.cardProfession}>{card.profession}</Text>
        </View>
      </Animated.View>
    </GestureDetector>
  );
};

export function ForYouCardStack() {
  const cards = DUMMY_SWIPE_CARDS;
  const router = useRouter();
  
  const activeIndexUI = useSharedValue(0);
  const globalSwipeX = useSharedValue(0);
  const globalTrigger = useSharedValue(0);

  const [activeIndexJS, setActiveIndexJS] = useState(0);

  const handleSwipeEndJS = () => {
    setActiveIndexJS((prev) => prev + 1);
  };

  const handleButtonAction = (direction: 'left' | 'right') => {
    if (activeIndexJS >= cards.length) return;
    globalTrigger.value = direction === 'left' ? -1 : 1;
  };

  const handlePressCard = (id: string) => {
    router.push(`/002-dating-matches/profile/${id}`);
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.cardsContainer}>
        {activeIndexJS < cards.length ? (
          <View style={styles.stackWrapper}>
            {cards.map((card, idx) => {
              // Only render the active, next two background cards, and the ONE just swiped off screen.
              if (idx < activeIndexJS - 1 || idx > activeIndexJS + 2) return null;

              return (
                <SwipeableCard
                  key={card.id}
                  card={card}
                  listIndex={idx}
                  activeIndexUI={activeIndexUI}
                  globalSwipeX={globalSwipeX}
                  globalTrigger={globalTrigger}
                  cardsLength={cards.length}
                  onSwipeEndJS={handleSwipeEndJS}
                  onPressCardJS={handlePressCard}
                />
              );
            }).reverse()}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No more profiles nearby.</Text>
          </View>
        )}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.actionButtonSecondary}
          onPress={() => handleButtonAction('left')}
          activeOpacity={0.8}
        >
          <Ionicons name="close" size={32} color={DatingTheme.colors.textMuted} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButtonPrimaryWrapper}
          onPress={() => handleButtonAction('right')}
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
          onPress={() => handleButtonAction('right')}
          activeOpacity={0.8}
        >
          <Ionicons name="heart" size={32} color={DatingTheme.colors.badge} />
        </TouchableOpacity>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cardsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    paddingBottom: 20,
    paddingHorizontal: 28,
  },
  stackWrapper: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 32,
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
  },
  cardGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '50%',
  },
  onlinePill: {
    position: 'absolute',
    top: DatingTheme.spacing.lg,
    left: DatingTheme.spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: DatingTheme.borderRadius.round,
    gap: 6,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50', // Green dot
  },
  onlineText: {
    color: DatingTheme.colors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  cardInfo: {
    position: 'absolute',
    bottom: DatingTheme.spacing.xl,
    left: DatingTheme.spacing.lg,
    right: DatingTheme.spacing.lg,
  },
  cardName: {
    color: DatingTheme.colors.text,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardProfession: {
    color: DatingTheme.colors.textMuted,
    fontSize: 16,
    fontWeight: '500',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: DatingTheme.spacing.xl,
    paddingBottom: DatingTheme.spacing.xxl,
    paddingTop: DatingTheme.spacing.md,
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: DatingTheme.colors.textMuted,
    fontSize: 16,
  },
});
