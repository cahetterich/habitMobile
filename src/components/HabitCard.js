import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { colors, spacing, radius } from '../theme/designSystem';

export default function HabitCard({ title, frequency, streak, doneToday, onToggle }) {
  return (
    <View style={styles.container}>
      <View style={styles.textArea}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.frequency}>{frequency}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{streak}</Text>
        </View>
      </View>
      <Switch
        value={doneToday}
        onValueChange={onToggle}
        trackColor={{ false: colors.border, true: colors.primarySoft }}
        thumbColor={doneToday ? colors.primary : '#FFFFFF'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md
  },
  textArea: {
    flex: 1,
    marginRight: spacing.md
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2
  },
  frequency: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: spacing.xs
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft
  },
  badgeText: {
    fontSize: 12,
    color: colors.primary
  }
});
