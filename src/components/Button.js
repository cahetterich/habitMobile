import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../theme/designSystem';

export default function Button({ label, variant = 'primary', style, ...props }) {
  const baseStyle = [styles.base];

  if (variant === 'primary') {
    baseStyle.push(styles.primary);
  } else if (variant === 'secondary') {
    baseStyle.push(styles.secondary);
  } else if (variant === 'ghost') {
    baseStyle.push(styles.ghost);
  }

  return (
    <TouchableOpacity style={[...baseStyle, style]} activeOpacity={0.9} {...props}>
      <Text
        style={[
          styles.label,
          variant === 'secondary' || variant === 'ghost'
            ? styles.labelSecondary
            : styles.labelPrimary
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center'
  },
  primary: {
    backgroundColor: colors.primary
  },
  secondary: {
    backgroundColor: colors.surface,
    borderColor: colors.primary
  },
  ghost: {
    backgroundColor: 'transparent'
  },
  label: {
    fontSize: 14,
    fontWeight: '500'
  },
  labelPrimary: {
    color: '#FFFFFF'
  },
  labelSecondary: {
    color: colors.primary
  }
});
