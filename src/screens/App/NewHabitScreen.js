// src/screens/App/NewHabitScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../../theme/designSystem';
import Button from '../../components/Button';
import { useHabits } from '../../context/HabitsContext';

export default function NewHabitScreen({ navigation }) {
  const { addHabit } = useHabits();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [frequency, setFrequency] = useState('daily'); // daily | weekdays | custom

  function handleCancel() {
    navigation.goBack();
  }

  function handleSave() {
    if (!name) {
      alert('Preencha o nome do hábito.');
      return;
    }

    let freqLabel = 'Todos os dias';
    if (frequency === 'weekdays') freqLabel = 'Seg–Sex';
    if (frequency === 'custom') freqLabel = 'Personalizado';

    addHabit({
      title: name,
      description,
      freq: freqLabel
    });

    alert('Hábito criado (mock). Na versão final, será salvo na API.');
    navigation.goBack();
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Novo hábito</Text>
        <Text style={styles.subtitle}>
          Crie um novo hábito para acompanhar no seu dia a dia.
        </Text>

        <View style={styles.card}>
          {/* Nome */}
          <View style={styles.field}>
            <Text style={styles.label}>Nome do hábito</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Ler 10 páginas"
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* Descrição */}
          <View style={styles.field}>
            <Text style={styles.label}>Descrição (opcional)</Text>
            <TextInput
              style={[styles.input, styles.textarea]}
              placeholder="Detalhe o que você quer fazer e por quê..."
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
            />
          </View>

          {/* Frequência */}
          <View style={styles.field}>
            <Text style={styles.label}>Frequência</Text>
            <View style={styles.chipsRow}>
              <FreqChip
                label="Todos os dias"
                active={frequency === 'daily'}
                onPress={() => setFrequency('daily')}
              />
              <FreqChip
                label="Seg–Sex"
                active={frequency === 'weekdays'}
                onPress={() => setFrequency('weekdays')}
              />
              <FreqChip
                label="Personalizado"
                active={frequency === 'custom'}
                onPress={() => setFrequency('custom')}
              />
            </View>
          </View>

          <Text style={styles.helperText}>
            Na integração final, este formulário irá salvar o hábito na API e
            aparecer na lista de hábitos e no dashboard.
          </Text>

          {/* Botões */}
          <View style={styles.buttonsRow}>
            <View style={{ flex: 1 }}>
              <Button
                label="Cancelar"
                variant="secondary"
                onPress={handleCancel}
              />
            </View>
            <View style={{ width: spacing.sm }} />
            <View style={{ flex: 1 }}>
              <Button label="Salvar hábito" onPress={handleSave} />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function FreqChip({ label, active, onPress }) {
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
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border
  },
  field: {
    marginBottom: spacing.lg
  },
  label: {
    fontSize: 13,
    color: colors.text,
    marginBottom: spacing.xs
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    fontSize: 14
  },
  textarea: {
    height: 100
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft
  },
  chipActive: {
    backgroundColor: colors.primary
  },
  chipLabel: {
    fontSize: 12,
    color: colors.primary
  },
  chipLabelActive: {
    color: '#FFFFFF'
  },
  helperText: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: spacing.sm,
    marginBottom: spacing.lg
  },
  buttonsRow: {
    flexDirection: 'row',
    alignItems: 'center'
  }
});

