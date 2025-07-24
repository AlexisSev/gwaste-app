/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#8BC500';
const tintColorDark = '#8BC500';
const primaryGreen = '#4BAE4F'; // Main green for buttons/icons
const accentYellow = '#F6F6B4'; // Accent yellow for secondary buttons
const inputBorderGray = '#BDBDBD'; // Input border/placeholder
const placeholderGray = '#BDBDBD';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: primaryGreen,
    icon: primaryGreen,
    tabIconDefault: inputBorderGray,
    tabIconSelected: primaryGreen,
    primary: primaryGreen,
    accent: accentYellow,
    inputBorder: inputBorderGray,
    placeholder: placeholderGray,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: primaryGreen,
    icon: primaryGreen,
    tabIconDefault: inputBorderGray,
    tabIconSelected: primaryGreen,
    primary: primaryGreen,
    accent: accentYellow,
    inputBorder: inputBorderGray,
    placeholder: placeholderGray,
  },
};
