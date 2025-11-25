import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Card from '../../components/Card';
import { colors, spacing, radius } from '../../theme/designSystem';

// MOCK de dados de progresso
// quantidade de hábitos concluídos em cada dia (máx 5)
const completionsLast7Days = [3, 4, 2, 5, 1, 3, 4];
const totalHabitsPerDay = 5;

const habitsPerformance = [
  { id: '1', name: 'Ler 10 páginas', completion: 86 },
  { id: '2', name: 'Beber 2L de água', completion: 72 },
  { id: '3', name: 'Estudar 30min', completion: 60 }
];

export default function ProgressScreen() {
  const daysWithAtLeastOne = useMemo(
    () => completionsLast7Days.filter((v) => v > 0).length,
    []
  );

  const bestDayIndex = useMemo(() => {
    let idx = 0;
    completionsLast7Days.forEach((v, i) => {
      if (v > completionsLast7Days[idx]) idx = i;
    });
    return idx;
  }, []);

  const avgCompletion = useMemo(() => {
    const total = completionsLast7Days.reduce((acc, v) => acc + v, 0);
    const maxTotal = totalHabitsPerDay * completionsLast7Days.length;
    return Math.round((total / maxTotal) * 100);
  }, []);

  const dayLabels = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']; // só pra legenda

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        {/* Cabeçalho */}
        <Text style={styles.title}>Progresso</Text>
        <Text style={styles.subtitle}>
          Acompanhe seu progresso geral ao longo dos dias.
        </Text>

        {/* Card: visão geral */}
        <Card style={styles.overviewCard}>
          <Text style={styles.sectionTitle}>Visão geral</Text>
          <Text style={styles.sectionSubtitle}>
            Resumo rápido da sua semana de hábitos.
          </Text>

          <View style={styles.metricsRow}>
            <View style={styles.metricBox}>
              <Text style={styles.metricLabel}>Dias com progresso</Text>
              <Text style={styles.metricValue}>{daysWithAtLeastOne}</Text>
              <Text style={styles.metricHint}>
                Pelo menos 1 hábito concluído.
              </Text>
            </View>

            <View style={styles.metricBox}>
              <Text style={styles.metricLabel}>Melhor dia</Text>
              <Text style={styles.metricValue}>
                {completionsLast7Days[bestDayIndex]}
              </Text>
              <Text style={styles.metricHint}>hábitos concluídos.</Text>
            </View>

            <View style={styles.metricBox}>
              <Text style={styles.metricLabel}>Média da semana</Text>
              <Text style={styles.metricValue}>{avgCompletion}%</Text>
              <Text style={styles.metricHint}>
                dos hábitos concluídos.
              </Text>
            </View>
          </View>
        </Card>

        {/* Card: gráfico últimos 7 dias */}
        <Card style={styles.chartCard}>
          <Text style={styles.sectionTitle}>Últimos 7 dias</Text>
          <Text style={styles.sectionSubtitle}>
            Cada barra representa quantos hábitos foram concluídos no dia.
          </Text>

          <View style={styles.chartRow}>
            {completionsLast7Days.map((value, index) => {
              const percent = (value / totalHabitsPerDay) * 100;
              return (
                <View key={index} style={styles.barWrapper}>
                  <View style={styles.barBackground}>
                    <View
                      style={[
                        styles.bar,
                        { height: `${percent}%` }
                      ]}
                    />
                  </View>
                  <Text style={styles.dayLabel}>{dayLabels[index]}</Text>
                </View>
              );
            })}
          </View>

          <Text style={styles.chartCaption}>
            Gráfico ilustrativo (mock). Na integração, será alimentado pelos
            dados reais dos seus hábitos.
          </Text>
        </Card>

        {/* Card: hábitos com melhor desempenho */}
        <Card style={styles.habitsCard}>
          <Text style={styles.sectionTitle}>Hábitos com melhor desempenho</Text>
          <Text style={styles.sectionSubtitle}>
            Veja quais hábitos você tem mantido com mais consistência.
          </Text>

          {habitsPerformance.map((habit) => (
            <View key={habit.id} style={styles.habitRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.habitName}>{habit.name}</Text>
                <View style={styles.progressLineBackground}>
                  <View
                    style={[
                      styles.progressLine,
                      { width: `${habit.completion}%` }
                    ]}
                  />
                </View>
              </View>
              <Text style={styles.habitPercent}>{habit.completion}%</Text>
            </View>
          ))}
        </Card>

        {/* espaço extra pra não colar na tab bar */}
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
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: spacing.xs,
    marginBottom: spacing.lg
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text
  },
  sectionSubtitle: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: spacing.xs,
    marginBottom: spacing.md
  },
  overviewCard: {
    marginBottom: spacing.lg
  },
  metricsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm
  },
  metricBox: {
    flexBasis: '30%',
    flexGrow: 1,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft
  },
  metricLabel: {
    fontSize: 11,
    color: colors.textMuted
  },
  metricValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginVertical: 2
  },
  metricHint: {
    fontSize: 11,
    color: colors.textMuted
  },
  chartCard: {
    marginBottom: spacing.lg
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 140,
    marginTop: spacing.md,
    marginBottom: spacing.sm
  },
  barWrapper: {
    flex: 1,
    alignItems: 'center'
  },
  barBackground: {
    width: 18,
    height: '100%',
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    justifyContent: 'flex-end',
    overflow: 'hidden'
  },
  bar: {
    width: '100%',
    borderRadius: radius.pill,
    backgroundColor: colors.primary
  },
  dayLabel: {
    marginTop: 4,
    fontSize: 11,
    color: colors.textMuted
  },
  chartCaption: {
    fontSize: 12,
    color: colors.textMuted
  },
  habitsCard: {
    marginBottom: spacing.lg
  },
  habitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    gap: spacing.sm
  },
  habitName: {
    fontSize: 13,
    color: colors.text
  },
  progressLineBackground: {
    marginTop: 4,
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    overflow: 'hidden'
  },
  progressLine: {
    height: '100%',
    borderRadius: radius.pill,
    backgroundColor: colors.primary
  },
  habitPercent: {
    fontSize: 12,
    color: colors.textMuted,
    width: 40,
    textAlign: 'right'
  }
});
