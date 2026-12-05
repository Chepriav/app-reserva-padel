import { Platform } from 'react-native';

// Every main screen's navy header has this height (below the status bar),
// so switching tabs never makes the top band jump
export const SCREEN_HEADER_HEIGHT = 56;

// On web the iPhone status bar area is painted once in App.js (see
// StatusBarFill), so headers must not add their own status bar padding
export const WEB_HEADER_OPTIONS = Platform.OS === 'web'
  ? { headerStatusBarHeight: 0, headerStyle: { height: SCREEN_HEADER_HEIGHT } }
  : {};
