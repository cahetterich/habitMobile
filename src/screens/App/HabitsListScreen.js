// src/screens/App/HabitsListScreen.js
import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, spacing, radius } from "../../theme/designSystem";
import Button from "../../components/Button";
import { useHabits } from "../../context/HabitsContext";

export default function HabitsListScreen({ navigation }) {
  const { habits, toggleToday, activeCount, doneTodayCount } = useHabits();

  const [filter, setFilter] = useState("all"); // all | done | pending
  const [search, setSearch] = useState("");

  const filteredHabits = useMemo(() => {
    return habits.filter((habit) => {
      if (search && !habit.title.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      if (filter === "done") return habit.doneToday;
      if (filter === "pending") return !habit.doneToday;
      return true;
    });
  }, [habits, filter, search]);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={styles.title}>Seus hábitos</Text>
          <Text style={styles.subtitle}>
            Veja todos os hábitos e o status de hoje.
          </Text>
        </View>

        {/* Card de filtros + contadores */}
        <View style={styles.filterCard}>
          <View style={styles.filterTopRow}>
            <Text style={styles.counterText}>
              <Text style={styles.counterStrong}>{activeCount}</Text> hábitos
              ativos ·{" "}
              <Text style={styles.counterStrong}>{doneTodayCount}</Text>{" "}
              concluídos hoje
            </Text>

            <View style={styles.chipsRow}>
              <Chip
                label="Todos"
                active={filter === "all"}
                onPress={() => setFilter("all")}
              />
              <Chip
                label="Concluídos hoje"
                active={filter === "done"}
                onPress={() => setFilter("done")}
              />
              <Chip
                label="Pendentes"
                active={filter === "pending"}
                onPress={() => setFilter("pending")}
              />
            </View>
          </View>

          <View style={styles.searchWrapper}>
            <Text style={styles.searchLabel}>Buscar hábito</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Digite o nome do hábito..."
              value={search}
              onChangeText={setSearch}
            />
          </View>
        </View>

        {/* Lista de hábitos */}
        <View style={styles.listCard}>
          {filteredHabits.map((habit) => (
            <View key={habit.id} style={styles.row}>
              <TouchableOpacity
                style={styles.rowMain}
                onPress={() =>
                  navigation.navigate("HabitDetail", { habitId: habit.id })
                }
              >
                <Text style={styles.habitTitle}>{habit.title}</Text>
                <Text style={styles.habitFreq}>{habit.freq}</Text>
                <Text style={styles.habitStreak}>{habit.streak}</Text>
              </TouchableOpacity>

              <View style={styles.rowRight}>
                <Text style={styles.habitStatus}>
                  {habit.doneToday ? "Concluído" : "Pendente"}
                </Text>
                <TouchableOpacity
                  onPress={() => toggleToday(habit.id)}
                  style={[
                    styles.actionButton,
                    habit.doneToday && styles.actionButtonDone,
                  ]}
                >
                  <Text
                    style={[
                      styles.actionLabel,
                      habit.doneToday && styles.actionLabelDone,
                    ]}
                  >
                    {habit.doneToday ? "Desmarcar" : "Marcar hoje"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          {filteredHabits.length === 0 && (
            <Text style={styles.emptyText}>
              Nenhum hábito encontrado com os filtros atuais.
            </Text>
          )}
        </View>

        {/* Botão para adicionar hábito */}
        <View style={styles.addWrapper}>
          <Button
            label="+ Adicionar hábito"
            onPress={() => navigation.navigate("NewHabit")}
          />
        </View>

        {/* Espaço extra pro conteúdo não ficar colado no tab bar */}
        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Chip({ label, active, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.chip, active && styles.chipActive]}
    >
      <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxl + 40,
  },
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  filterCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  filterTopRow: {
    gap: spacing.sm,
  },
  counterText: {
    fontSize: 13,
    color: colors.textMuted,
  },
  counterStrong: {
    fontWeight: "600",
    color: colors.text,
  },
  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },
  chipActive: {
    backgroundColor: colors.primary,
  },
  chipLabel: {
    fontSize: 12,
    color: colors.primary,
  },
  chipLabelActive: {
    color: "#FFFFFF",
  },
  searchWrapper: {
    marginTop: spacing.md,
  },
  searchLabel: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 4,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    fontSize: 14,
  },
  listCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowMain: {
    flex: 1,
  },
  rowRight: {
    alignItems: "flex-end",
    marginLeft: spacing.md,
    gap: spacing.xs,
  },
  habitTitle: {
    fontSize: 14,
    color: colors.text,
    fontWeight: "500",
  },
  habitFreq: {
    fontSize: 12,
    color: colors.textMuted,
  },
  habitStreak: {
    fontSize: 12,
    color: colors.primary,
    marginTop: 2,
  },
  habitStatus: {
    fontSize: 12,
    color: colors.textMuted,
  },
  actionButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: "transparent",
  },
  actionButtonDone: {
    borderColor: colors.success,
    backgroundColor: colors.success,
  },
  actionLabel: {
    fontSize: 12,
    color: colors.primary,
  },
  actionLabelDone: {
    color: "#FFFFFF",
  },
  emptyText: {
    fontSize: 13,
    color: colors.textMuted,
    paddingVertical: spacing.lg,
    textAlign: "center",
  },
  addWrapper: {
    marginTop: spacing.lg,
  },
});
