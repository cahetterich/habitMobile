import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../../theme/designSystem';
import Button from '../../components/Button';
import { useHabits } from '../../context/HabitsContext';

export default function HabitDetailScreen({ route, navigation }) {
  const { habits, toggleToday } = useHabits();
  const { habitId } = route.params;

  const habit = habits.find((h) => h.id === habitId);

  if (!habit) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
        >
          <Text style={styles.backLink} onPress={() => navigation.goBack()}>
            ← Voltar para hábitos
          </Text>
          <View style={styles.card}>
            <Text style={styles.notFoundText}>
              Hábito não encontrado. Ele pode ter sido removido.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const statusLabel = habit.doneToday ? 'Concluído hoje' : 'Pendente hoje';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.backLink} onPress={() => navigation.goBack()}>
              ← Voltar para hábitos
            </Text>
            <Text style={styles.title}>{habit.title}</Text>
            <Text style={styles.subtitle}>
              Acompanhe os detalhes e o progresso deste hábito.
            </Text>
            <Text style={styles.frequency}>
              Frequência: <Text style={styles.frequencyStrong}>{habit.freq}</Text>
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Sobre este hábito</Text>
          <Text style={styles.description}>
            {habit.description ||
              'Você pode usar este espaço para descrever por que este hábito é importante, qual é o objetivo e em que contexto ele será realizado.'}
          </Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Streak atual</Text>
            <Text style={styles.infoValue}>
              {habit.streak} {habit.streak === 1 ? 'dia' : 'dias'}
            </Text>
          </View>

          <View style={styles.statusPill}>
            <View
              style={[
                styles.statusDot,
                habit.doneToday ? styles.statusDotDone : styles.statusDotPending
              ]}
            />
            <Text style={styles.statusText}>{statusLabel}</Text>
          </View>

          <View style={styles.buttonWrapper}>
            <Button
              label={
                habit.doneToday ? 'Desmarcar hoje' : 'Marcar como concluído hoje'
              }
              onPress={() => toggleToday(habit.id)}
            />
          </View>
        </View>

        <View style={styles.secondaryCard}>
          <Text style={styles.sectionTitle}>Histórico (exemplo)</Text>
          <Text style={styles.progressText}>
            Nesta versão demo, estes dados são ilustrativos. Quando a API
            estiver integrada, esta seção mostrará o histórico real desse hábito.
          </Text>

          <View style={styles.fakeChart} />
          <Text style={styles.chartHint}>
            Gráfico ilustrativo. Será substituído por dados reais na integração.
          </Text>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background
  },
  container: {
    flex: 1,
    backgroundColor: colors.background
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxl + 40
  },
  headerRow: {
    marginBottom: spacing.lg
  },
  backLink: {
    fontSize: 13,
    color: colors.primary
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.xs
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: spacing.xs
  },
  frequency: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: spacing.xs
  },
  frequencyStrong: {
    color: colors.text,
    fontWeight: '500'
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg
  },
  secondaryCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm
  },
  description: {
    fontSize: 14,
    color: colors.text,
    marginBottom: spacing.lg
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm
  },
  infoLabel: {
    fontSize: 13,
    color: colors.textMuted
  },
  infoValue: {
    fontSize: 13,
    color: colors.text,
    fontWeight: '500'
  },
  statusPill: {
    marginTop: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing.xs
  },
  statusDotDone: {
    backgroundColor: colors.success
  },
  statusDotPending: {
    backgroundColor: '#E2C036'
  },
  statusText: {
    fontSize: 12,
    color: colors.text
  },
  buttonWrapper: {
    marginTop: spacing.lg
  },
  progressText: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: spacing.md
  },
  fakeChart: {
    height: 100,
    borderRadius: radius.md,
    backgroundColor: '#F3F4F6',
    marginBottom: spacing.sm
  },
  chartHint: {
    fontSize: 11,
    color: colors.textMuted
  },
  notFoundText: {
    fontSize: 14,
    color: colors.text
  }
});
