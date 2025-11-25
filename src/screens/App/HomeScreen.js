// src/screens/App/HomeScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../../theme/designSystem';
import Card from '../../components/Card';
import { useHabits } from '../../context/HabitsContext';

export default function HomeScreen() {
  const {
    habits,
    activeCount,
    doneTodayCount,
    bestStreak,
    toggleToday
  } = useHabits();

  const progressPercent =
    activeCount === 0 ? 0 : Math.round((doneTodayCount / activeCount) * 100);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        {/* Saudação */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Olá, Carla 👋</Text>
          <Text style={styles.subtitle}>
            Aqui está uma visão geral dos seus hábitos hoje.
          </Text>
        </View>

        {/* Cards de métricas */}
        <View style={styles.metricsRow}>
          <View style={[styles.metricCard, styles.metricPrimary]}>
            <Text style={styles.metricTitle}>Hábitos ativos</Text>
            <Text style={styles.metricValue}>{activeCount}</Text>
            <Text style={styles.metricCaption}>
              Total de hábitos que você acompanha.
            </Text>
          </View>

          <View style={[styles.metricCard, styles.metricSuccess]}>
            <Text style={styles.metricTitle}>Concluídos hoje</Text>
            <Text style={styles.metricValue}>{doneTodayCount}</Text>
            <Text style={styles.metricCaption}>
              Marcados como feitos no dia.
            </Text>
          </View>

          <View style={[styles.metricCard, styles.metricStreak]}>
            <Text style={styles.metricTitle}>Maior streak</Text>
            <Text style={styles.metricValue}>{bestStreak}</Text>
            <Text style={styles.metricCaption}>
              Sequência mais longa sem quebrar.
            </Text>
          </View>
        </View>

        {/* Resumo de hoje */}
        <Card style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Resumo de hoje</Text>
          <Text style={styles.summaryText}>
            Hoje você concluiu {doneTodayCount} de {activeCount} hábitos.
          </Text>
          <View style={styles.progressBackground}>
            <View
              style={[styles.progressBar, { width: `${progressPercent}%` }]}
            />
          </View>
          <Text style={styles.summaryInfo}>
            Streak geral: {bestStreak} dias seguidos
          </Text>
        </Card>

        {/* Hábitos de hoje */}
        <Card style={styles.todayCard}>
          <Text style={styles.sectionTitle}>Hábitos de hoje</Text>
          <Text style={styles.sectionSubtitle}>
            Veja rapidamente o status dos hábitos do dia.
          </Text>

          {habits.map((habit) => (
            <View key={habit.id} style={styles.habitRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.habitTitle}>{habit.title}</Text>
                <Text style={styles.habitFreq}>{habit.freq}</Text>
              </View>
              <Text style={styles.habitStatus}>
                {habit.doneToday ? 'Concluído' : 'Pendente'}
              </Text>
              <Text
                onPress={() => toggleToday(habit.id)}
                style={[
                  styles.habitAction,
                  habit.doneToday && styles.habitActionDone
                ]}
              >
                {habit.doneToday ? 'Desmarcar' : 'Marcar hoje'}
              </Text>
            </View>
          ))}
        </Card>

        {/* Gráfico Últimos 7 dias (mock) */}
        <Card style={styles.chartCard}>
          <Text style={styles.sectionTitle}>Últimos 7 dias</Text>
          <View style={styles.chartRow}>
            {[40, 60, 50, 80, 70, 65, 90].map((h, i) => (
              <View key={i} style={styles.barWrapper}>
                <View style={[styles.bar, { height: `${h}%` }]} />
              </View>
            ))}
          </View>
          <Text style={styles.chartCaption}>
            Gráfico ilustrativo. Em breve, conectado aos dados reais.
          </Text>
        </Card>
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
    paddingBottom: spacing.xxl
  },
  header: {
    marginBottom: spacing.lg
  },
  greeting: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: spacing.xs
  },
  metricsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg
  },
  metricCard: {
    flexBasis: '32%',
    flexGrow: 1,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border
  },
  metricPrimary: {
    borderTopWidth: 3,
    borderTopColor: colors.primary
  },
  metricSuccess: {
    borderTopWidth: 3,
    borderTopColor: colors.success
  },
  metricStreak: {
    borderTopWidth: 3,
    borderTopColor: '#C27949'
  },
  metricTitle: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: spacing.xs
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs
  },
  metricCaption: {
    fontSize: 11,
    color: colors.textMuted
  },
  summaryCard: {
    marginBottom: spacing.lg
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.xs,
    color: colors.text
  },
  summaryText: {
    fontSize: 14,
    color: colors.text,
    marginBottom: spacing.sm
  },
  progressBackground: {
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    overflow: 'hidden',
    marginBottom: spacing.sm
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.primary
  },
  summaryInfo: {
    fontSize: 12,
    color: colors.textMuted
  },
  todayCard: {
    marginBottom: spacing.lg
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs
  },
  sectionSubtitle: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: spacing.md
  },
  habitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border
  },
  habitTitle: {
    fontSize: 14,
    color: colors.text
  },
  habitFreq: {
    fontSize: 12,
    color: colors.textMuted
  },
  habitStatus: {
    fontSize: 13,
    color: colors.textMuted,
    marginHorizontal: spacing.sm
  },
  habitAction: {
    fontSize: 13,
    color: colors.primary
  },
  habitActionDone: {
    color: colors.success
  },
  chartCard: {
    marginBottom: spacing.lg
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 120,
    marginTop: spacing.md,
    marginBottom: spacing.sm
  },
  barWrapper: {
    flex: 1,
    alignItems: 'center'
  },
  bar: {
    width: 14,
    borderRadius: radius.pill,
    backgroundColor: colors.primary
  },
  chartCaption: {
    fontSize: 12,
    color: colors.textMuted
  }
});

