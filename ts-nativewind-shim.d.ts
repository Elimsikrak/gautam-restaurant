// Type-only shim: allow `className` on React Native components for TS.
// Does NOT provide runtime styling.
//
// IMPORTANT: Only augment prop interfaces. Do not redeclare react-native exports.

import "react-native";

declare module "react-native" {
  interface ViewProps {
    className?: string;
  }

  interface TextProps {
    className?: string;
  }

  interface PressableProps {
    className?: string;
  }

  interface ScrollViewProps {
    className?: string;
  }

  interface TextInputProps {
    className?: string;
  }

  // Image props interface is optional; if it exists in your RN version, it will be augmented.
  interface ImageProps {
    className?: string;
  }
}
