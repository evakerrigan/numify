import { useWindowDimensions } from 'react-native';

export const MOBILE_BREAKPOINT = 640;

/**
 * Tracks whether the current window width is below the mobile breakpoint.
 */
export const useIsMobile = (breakpoint = MOBILE_BREAKPOINT): boolean => {
  const { width } = useWindowDimensions();
  return width < breakpoint;
};
