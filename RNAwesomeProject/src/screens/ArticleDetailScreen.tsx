import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getArticle } from '../api/articles';
import RequestFeedback from '../components/RequestFeedback';
import useRequest from '../hooks/useRequest';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'ArticleDetail'>;

export default function ArticleDetailScreen({ route }: Props) {
  const { postId } = route.params;
  const insets = useSafeAreaInsets();
  const load = useCallback(
    (signal: AbortSignal) => getArticle(postId, signal),
    [postId],
  );
  const { state, retry } = useRequest(load);
  if (state.status === 'loading') {
    return <RequestFeedback loading />;
  }
  if (state.status === 'error') {
    return <RequestFeedback message={state.message} onRetry={retry} />;
  }
  const article = state.data;
  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        {
          paddingLeft: insets.left + 24,
          paddingRight: insets.right + 24,
          paddingBottom: insets.bottom + 32,
        },
      ]}
    >
      <Text style={styles.articleNumber}>
        文章 {String(article.id).padStart(2, '0')}
      </Text>
      <Text accessibilityRole="header" selectable style={styles.title}>
        {article.title}
      </Text>
      <Text style={styles.author}>作者 ID：{article.userId}</Text>
      <View style={styles.divider} />
      <Text selectable style={styles.body}>
        {article.body}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 32 },
  articleNumber: {
    fontSize: 13,
    color: '#2563eb',
    fontWeight: '600',
    marginBottom: 16,
  },
  title: { fontSize: 28, lineHeight: 38, fontWeight: '700', color: '#0f172a' },
  author: { fontSize: 14, lineHeight: 22, color: '#64748b', marginTop: 20 },
  divider: { height: 1, backgroundColor: '#e2e8f0', marginVertical: 28 },
  body: { fontSize: 17, lineHeight: 30, color: '#334155' },
});
