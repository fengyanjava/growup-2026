import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        {
          paddingLeft: insets.left + 20,
          paddingRight: insets.right + 20,
          paddingBottom: insets.bottom + 24,
        },
      ]}
    >
      <Text style={styles.eyebrow}>AWESOME PROJECT</Text>
      <Text accessibilityRole="header" style={styles.heading}>
        从这里开始
      </Text>
      <Text style={styles.description}>选择一个入口，探索示例与文章。</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="原始示例"
        onPress={() => navigation.navigate('OriginalApp')}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      >
        <View style={styles.cardHeading}>
          <Text style={styles.number}>01</Text>
          <Text style={styles.arrow}>↗</Text>
        </View>
        <Text style={styles.cardTitle}>原始示例</Text>
        <Text style={styles.cardDescription}>方向切换、布局色块与图片展示</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="文章列表"
        onPress={() => navigation.navigate('ArticleList')}
        style={({ pressed }) => [
          styles.card,
          styles.articleCard,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.cardHeading}>
          <Text style={styles.number}>02</Text>
          <Text style={styles.arrow}>↗</Text>
        </View>
        <Text style={styles.cardTitle}>文章列表</Text>
        <Text style={styles.cardDescription}>浏览文章，点击阅读完整内容</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 32 },
  eyebrow: {
    fontSize: 12,
    letterSpacing: 2,
    fontWeight: '700',
    color: '#2563eb',
  },
  heading: { fontSize: 32, fontWeight: '700', color: '#0f172a', marginTop: 12 },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#64748b',
    marginTop: 10,
    marginBottom: 28,
  },
  card: {
    padding: 24,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 16,
    boxShadow: '1px 4px 12px 0 #00000030',
  },
  articleCard: { backgroundColor: '#eff6ff', borderColor: '#bfdbfe' },
  pressed: { opacity: 0.7 },
  cardHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  number: { fontSize: 14, color: '#2563eb', fontWeight: '700' },
  arrow: { fontSize: 24, color: '#2563eb' },
  cardTitle: { fontSize: 22, fontWeight: '600', color: '#0f172a' },
  cardDescription: {
    fontSize: 14,
    lineHeight: 22,
    color: '#64748b',
    marginTop: 8,
  },
});
