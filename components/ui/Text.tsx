// components/ui/Text.tsx
import React from 'react';
import {
  Text as RNText,
  TextProps as RNTextProps,
  StyleProp,
  TextStyle,
  useColorScheme,
} from 'react-native';

type Category = 'h1' | 'h2' | 'h3' | 'h5' | 's1' | 'p' | 'caption' | 'c1' | 'h6' | 's2' | 'p1';
type Appearance = 'default' | 'primary' | 'secondary' | 'hint';

interface CustomTextProps extends RNTextProps {
  category?: Category;
  appearance?: Appearance;
  style?: StyleProp<TextStyle>;
}

const fontStyles: Record<Category, TextStyle> = {
  h1: { fontSize: 32, fontWeight: '500' },
  h2: { fontSize: 24, fontWeight: '600' },
  h3: { fontSize: 20, fontWeight: '500' },
  h5: { fontSize: 16, fontWeight: 'bold' },
  h6: { fontSize: 14, fontWeight: 'bold' },
  s1: { fontSize: 16, fontWeight: '500' },
  s2: { fontSize: 14, fontWeight: '500' },
  p: { fontSize: 14, fontWeight: '400' },
  p1: { fontSize: 16, fontWeight: '400' },
  caption: { fontSize: 12, fontWeight: '300' },
  c1: { fontSize: 10, fontWeight: '300' },
};

const getAppearanceColor = (appearance: Appearance, colorScheme: 'light' | 'dark') => {
  switch (appearance) {
    case 'primary':
      return '#3BA3FF';
    case 'secondary':
      return colorScheme === 'dark' ? '#aaa' : '#666';
    case 'hint':
      return colorScheme === 'dark' ? '#777' : '#999';
    case 'default':
    default:
      return colorScheme === 'dark' ? '#fff' : '#000';
  }
};

export default function Text({
  category = 'p',
  appearance = 'default',
  style,
  children,
  ...props
}: CustomTextProps) {
  const colorScheme = useColorScheme() || 'light';

  return (
    <RNText
      {...props}
      allowFontScaling={false}
      style={[
        {
          fontFamily: 'SpaceMono',
          includeFontPadding: false,
          color: getAppearanceColor(appearance, colorScheme),
        },
        fontStyles[category],
        style,
      ]}
    >
      {children}
    </RNText>
  );
}
