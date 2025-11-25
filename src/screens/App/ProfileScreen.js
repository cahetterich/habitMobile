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
import { useAuth } from '../../context/AuthContext';

export default function ProfileScreen() {
  const { logout } = useAuth();

  const [firstName, setFirstName] = useState('Carla');
  const [lastName, setLastName] = useState('WORLITZ');
  const [email, setEmail] = useState('email@email.com');

  const [theme, setTheme] = useState('light'); // light | dark (ilustrativo)
  const [receiveNews, setReceiveNews] = useState(true);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  function handleSaveProfile() {
    // stub – na integração real vai chamar API
    alert('Perfil salvo (stub). Na versão final, será enviado para a API.');
  }

  function handleUpdatePassword() {
    // stub – validação real depois
    alert('Senha atualizada (stub). Na versão final, será validada no servidor.');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Cabeçalho com botão de sair */}
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Perfil</Text>
            <Text style={styles.subtitle}>
              Ajuste seus dados básicos, preferências e configurações de segurança da sua conta.
            </Text>
          </View>
          <Text style={styles.logout} onPress={logout}>
            Sair
          </Text>
        </View>

        {/* Card: Dados da conta */}
        <View style={styles.cardRow}>
          <View style={[styles.card, styles.cardLeft]}>
            <View style={styles.avatarRow}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>C</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>Dados da conta</Text>
                <Text style={styles.cardSubtitle}>
                  Essas informações identificam você no HabitFlow.
                </Text>
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Nome</Text>
              <TextInput
                style={styles.input}
                value={firstName}
                onChangeText={setFirstName}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Sobrenome</Text>
              <TextInput
                style={styles.input}
                value={lastName}
                onChangeText={setLastName}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={{ marginTop: spacing.lg }}>
              <Button label="Salvar alterações" onPress={handleSaveProfile} />
            </View>
          </View>

          {/* Card: Preferências */}
          <View style={[styles.card, styles.cardRight]}>
            <Text style={styles.cardTitle}>Preferências</Text>
            <Text style={styles.cardSubtitle}>
              Personalize a experiência visual e de notificações.
            </Text>

            <View style={styles.field}>
              <Text style={styles.label}>Tema</Text>
              <View style={styles.chipsRow}>
                <PrefChip
                  label="Claro"
                  active={theme === 'light'}
                  onPress={() => setTheme('light')}
                />
                <PrefChip
                  label="Escuro"
                  active={theme === 'dark'}
                  onPress={() => setTheme('dark')}
                />
              </View>
            </View>

            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setReceiveNews((prev) => !prev)}
            >
              <View
                style={[
                  styles.checkbox,
                  receiveNews && styles.checkboxChecked
                ]}
              >
                {receiveNews && <View style={styles.checkboxInner} />}
              </View>
              <Text style={styles.checkboxLabel}>
                Receber lembretes e novidades por email
              </Text>
            </TouchableOpacity>

            <Text style={styles.helperText}>
              Essas opções são ilustrativas nesta versão demo. Na integração
              final, serão salvas junto com a sua conta.
            </Text>
          </View>
        </View>

        {/* Card: Segurança */}
        <View style={[styles.card, styles.securityCard]}>
          <Text style={styles.cardTitle}>Segurança</Text>
          <Text style={styles.cardSubtitle}>
            Altere sua senha com segurança. Na versão final, essa ação será validada no servidor.
          </Text>

          <View style={styles.field}>
            <Text style={styles.label}>Senha atual</Text>
            <TextInput
              style={styles.input}
              value={currentPassword}
              onChangeText={setCurrentPassword}
              secureTextEntry
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Nova senha</Text>
            <TextInput
              style={styles.input}
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Confirmar nova senha</Text>
            <TextInput
              style={styles.input}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />
          </View>

          <View style={{ marginTop: spacing.lg }}>
            <Button label="Atualizar senha" onPress={handleUpdatePassword} />
          </View>

          <Text style={styles.securityHint}>
            Recomenda-se usar pelo menos 6 caracteres.
          </Text>
        </View>

        {/* Espaço pro conteúdo não colar na tab bar */}
        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function PrefChip({ label, active, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.chip,
        active && styles.chipActive
      ]}
    >
      <Text
        style={[
          styles.chipLabel,
          active && styles.chipLabelActive
        ]}
      >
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    marginBottom: spacing.lg
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: spacing.xs
  },
  logout: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '500',
    paddingTop: 4
  },
  cardRow: {
    gap: spacing.lg,
    marginTop: spacing.lg,
    marginBottom: spacing.lg
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border
  },
  cardLeft: {},
  cardRight: {},
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs
  },
  cardSubtitle: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: spacing.md
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg
  },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center'
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary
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
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.xs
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
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    gap: spacing.sm
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center'
  },
  checkboxChecked: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft
  },
  checkboxInner: {
    width: 10,
    height: 10,
    borderRadius: 2,
    backgroundColor: colors.primary
  },
  checkboxLabel: {
    fontSize: 13,
    color: colors.text
  },
  helperText: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: spacing.md
  },
  securityCard: {
    marginTop: spacing.lg
  },
  securityHint: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: spacing.sm
  }
});

