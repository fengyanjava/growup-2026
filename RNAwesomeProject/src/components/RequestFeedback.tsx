import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props =
  | { loading: true; message?: never; onRetry?: never }
  | { loading?: false; message: string; onRetry?: () => void };

export default function RequestFeedback({ loading, message, onRetry }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingLeft: insets.left + 32,
          paddingRight: insets.right + 32,
          paddingBottom: insets.bottom + 32,
        },
      ]}
    >
      {loading ? <ActivityIndicator size="large" color="#2563eb" /> : null}
      <Text
        accessibilityRole={loading ? 'text' : 'alert'}
        style={styles.message}
      >
        {loading ? '正在加载文章…' : message}
      </Text>
      {onRetry ? (
        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>重试</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  message: {
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    color: '#64748b',
    marginTop: 16,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  pressed: { opacity: 0.7 },
});
