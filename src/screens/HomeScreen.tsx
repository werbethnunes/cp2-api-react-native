import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { RootStackParamList } from '../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const colors = {
  background: '#0D1117',
  surface: '#161B22',
  surfaceLight: '#21262D',
  border: '#30363D',
  text: '#F0F6FC',
  muted: '#9197AE',
  accent: '#F02D3A',
  redDark: '#DD0426',
};

type MenuCardProps = {
  title: string;
  label: string;
  initials: string;
  onPress: () => void;
};

function MenuCard({ title, label, initials, onPress }: MenuCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.cardLeft}>
        <View style={styles.cardIcon}>
          <Text style={styles.cardIconText}>{initials}</Text>
        </View>

        <View>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardLabel}>{label}</Text>
        </View>
      </View>

      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

export function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>PA</Text>
          </View>

          <View style={styles.headerText}>
            <Text style={styles.appName}>Portal Acadêmico</Text>
            <Text style={styles.appSubtitle}>Painel do aluno</Text>
          </View>
        </View>

        <View style={styles.featuredCard}>
          <Text style={styles.featuredSmall}>Painel principal</Text>
          <Text style={styles.featuredTitle}>Selecione uma área</Text>
        </View>

        <View style={styles.quickActions}>
          <Pressable
            style={styles.quickButton}
            onPress={() => navigation.navigate('Users')}
          >
            <Text style={styles.quickNumber}>10</Text>
            <Text style={styles.quickLabel}>Alunos</Text>
          </Pressable>

          <Pressable
            style={styles.quickButton}
            onPress={() => navigation.navigate('Posts')}
          >
            <Text style={styles.quickNumber}>20</Text>
            <Text style={styles.quickLabel}>Publicações</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Acessos</Text>

        <View style={styles.menu}>
          <MenuCard
            title="Alunos"
            label="Consultar registros"
            initials="AL"
            onPress={() => navigation.navigate('Users')}
          />

          <MenuCard
            title="Publicações"
            label="Comunicados recentes"
            initials="PB"
            onPress={() => navigation.navigate('Posts')}
          />

          <MenuCard
            title="Novo comunicado"
            label="Criar publicação"
            initials="NC"
            onPress={() => navigation.navigate('CreatePost')}
          />

          <MenuCard
            title="Teste de conexão"
            label="Verificar resposta do sistema"
            initials="TC"
            onPress={() => navigation.navigate('ErrorTest')}
          />

          <MenuCard
            title="Alunos Fetch"
            label="Versão alternativa"
            initials="AF"
            onPress={() => navigation.navigate('UsersFetch')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    padding: 22,
    paddingBottom: 34,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 8,
    marginBottom: 24,
  },
  logo: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
  },
  headerText: {
    flex: 1,
  },
  appName: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
  },
  appSubtitle: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 2,
  },
  featuredCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    padding: 22,
    marginBottom: 14,
  },
  featuredSmall: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  featuredTitle: {
    color: colors.text,
    fontSize: 25,
    fontWeight: '900',
    lineHeight: 31,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 26,
  },
  quickButton: {
    flex: 1,
    backgroundColor: colors.surfaceLight,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 16,
  },
  quickNumber: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
  },
  quickLabel: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 4,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 12,
  },
  menu: {
    gap: 12,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  cardIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.redDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIconText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '900',
  },
  cardTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  cardLabel: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 3,
  },
  arrow: {
    color: colors.accent,
    fontSize: 28,
    fontWeight: '900',
    marginLeft: 10,
  },
});