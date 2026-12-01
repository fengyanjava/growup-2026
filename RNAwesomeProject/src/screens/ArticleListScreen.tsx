import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getArticles } from '../api/articles';
import RequestFeedback from '../components/RequestFeedback';
import useRequest from '../hooks/useRequest';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'ArticleList'>;

export default function ArticleListScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { state, retry } = useRequest(getArticles);
  if (state.status === 'loading') {
    return <RequestFeedback loading />;
  }
  if (state.status === 'error') {
    return <RequestFeedback message={state.message} onRetry={retry} />;
  }
  return (
    <FlatList
      data={state.data}
      keyExtractor={item => String(item.id)}
      contentContainerStyle={[
        styles.content,
        {
          paddingLeft: insets.left + 20,
          paddingRight: insets.right + 20,
          paddingBottom: insets.bottom + 24,
        },
      ]}
      ListHeaderComponent={
        <View style={styles.heading}>
          <Text style={styles.count}>共 {state.data.length} 篇文章</Text>
          <Text style={styles.hint}>选择一篇，开始阅读</Text>
        </View>
      }
      ListEmptyComponent={<RequestFeedback message="暂无文章" />}
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`阅读文章：${item.title}`}
          onPress={() =>
            navigation.navigate('ArticleDetail', { postId: item.id })
          }
          style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        >
          <Text style={styles.articleNumber}>
            文章 {String(item.id).padStart(2, '0')}
          </Text>
          <Text numberOfLines={2} style={styles.title}>
            {item.title}
          </Text>
          <Text numberOfLines={3} style={styles.summary}>
            {item.body.replace(/\n/g, ' ')}
          </Text>
          <Text style={styles.readMore}>阅读全文 →</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingTop: 24 },
  heading: { marginBottom: 24 },
  count: { fontSize: 24, fontWeight: '700', color: '#0f172a' },
  hint: { fontSize: 14, color: '#64748b', marginTop: 8 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  pressed: { opacity: 0.7 },
  articleNumber: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2563eb',
    marginBottom: 10,
  },
  title: { fontSize: 18, lineHeight: 26, fontWeight: '600', color: '#0f172a' },
  summary: { fontSize: 14, lineHeight: 22, color: '#64748b', marginTop: 10 },
  readMore: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563eb',
    marginTop: 20,
  },
});
