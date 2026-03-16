import { Keyframe } from 'react-native-reanimated';

/**
 * Custom 3D perspective entrance animation.
 * Cards fly in from below, slightly tilted in 3D space, then flatten out and settle.
 * The springify-like settle is achieved via the easing curve.
 */
export const PerspectiveEnterKeyframe = new Keyframe({
  0: {
    opacity: 0,
    transform: [
      { perspective: 800 },
      { translateY: 80 },
      { rotateX: '30deg' },
      { scale: 0.88 },
    ],
  },
  60: {
    opacity: 1,
    transform: [
      { perspective: 800 },
      { translateY: -6 },
      { rotateX: '-4deg' }, // slight overshoot for spring-like feel
      { scale: 1.02 },
    ],
  },
  100: {
    opacity: 1,
    transform: [
      { perspective: 800 },
      { translateY: 0 },
      { rotateX: '0deg' },
      { scale: 1 },
    ],
  },
}).duration(560);
