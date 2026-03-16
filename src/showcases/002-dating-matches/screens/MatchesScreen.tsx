import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import Animated, { useSharedValue, useAnimatedScrollHandler } from 'react-native-reanimated';
import { TopSegmentHeader } from '../components/TopSegmentHeader';
import { MatchCard, MatchData } from '../components/MatchCard';
import { ForYouCardStack } from '../components/ForYouCardStack';
import { DatingTheme } from '../constants/theme';
import { DUMMY_MATCHES } from '../constants/mockData';

const AnimatedFlashList = Animated.createAnimatedComponent(FlashList<MatchData>);

export default function MatchesScreen() {
  const [activeSegment, setActiveSegment] = useState<'Matches' | 'ForYou'>('Matches');
  const router = useRouter();

  const scrollY = useSharedValue(0);
  const listHeight = useSharedValue(500);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const handleCardPress = useCallback((match: MatchData) => {
    router.push(`/(showcases)/002-dating-matches/profile/${match.id}`);
  }, [router]);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[DatingTheme.colors.backgroundTop, DatingTheme.colors.backgroundBottom]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.8 }}
        style={StyleSheet.absoluteFillObject}
      />

      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <TopSegmentHeader
          activeSegment={activeSegment}
          onSegmentChange={setActiveSegment}
        />

        {activeSegment === 'Matches' ? (
          <View
            style={styles.listContainer}
            onLayout={(e) => {
              listHeight.value = e.nativeEvent.layout.height;
            }}
          >
            <AnimatedFlashList
              data={DUMMY_MATCHES}
              renderItem={({ item, index }) => (
                <MatchCard
                  match={item}
                  index={index}
                  scrollY={scrollY}
                  listHeight={listHeight}
                  onPress={handleCardPress}
                />
              )}
              masonry={true}
              numColumns={2}
              onScroll={scrollHandler}
              scrollEventThrottle={16}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={<View style={{ height: 40 }} />}
            />
          </View>
        ) : (
          <ForYouCardStack />
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: DatingTheme.spacing.xs,
  },
  listContent: {
    paddingTop: DatingTheme.spacing.md,
    paddingBottom: DatingTheme.spacing.xl,
  },
});
