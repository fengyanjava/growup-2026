import { PropsWithChildren, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const OriginalAppScreen = () => {
  const insets = useSafeAreaInsets();
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('ltr');
  const imageUri =
    'https://img.36krcdn.com/hsossms/20261201/v2_039686c54b0c495998cd1912c9dfac29@000000@ai_oswg361410oswg1248oswg1872_img_000~tplv-1marlgjv7f-ai-v3:600:400:600:400:q70.jpg?x-oss-process=image/format,webp';

  return (
    <View
      style={[
        styles.screen,
        {
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      <PreviewLayout
        label="direction"
        selectedValue={direction}
        values={['ltr', 'rtl']}
        setSelectedValue={setDirection}
      >
        <View style={[styles.box, styles.powderBlue]} />
        <View style={[styles.box, styles.skyBlue]} />
        <View style={[styles.box, styles.steelBlue]} />
        <Image
          source={{ uri: imageUri }}
          style={styles.image}
          accessibilityLabel="示例图片"
        />
        <Text>The Image</Text>
      </PreviewLayout>
    </View>
  );
};

type PreviewLayoutProps = PropsWithChildren<{
  label: string;
  values: ('ltr' | 'rtl')[];
  selectedValue: 'ltr' | 'rtl';
  setSelectedValue: (value: 'ltr' | 'rtl') => void;
}>;

const PreviewLayout = ({
  label,
  children,
  values,
  selectedValue,
  setSelectedValue,
}: PreviewLayoutProps) => (
  <ScrollView contentContainerStyle={styles.content}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.row}>
      {values.map(value => (
        <TouchableOpacity
          key={value}
          accessibilityRole="button"
          accessibilityState={{ selected: selectedValue === value }}
          onPress={() => setSelectedValue(value)}
          style={[styles.button, selectedValue === value && styles.selected]}
        >
          <Text
            style={[
              styles.buttonLabel,
              selectedValue === value && styles.selectedLabel,
            ]}
          >
            {value}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
    <View style={[styles.container, { [label]: selectedValue }]}>
      {children}
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: 'yellow' },
  content: { padding: 10, flexGrow: 1, paddingTop: 1 },
  powderBlue: { backgroundColor: 'powderblue' },
  skyBlue: { backgroundColor: 'skyblue' },
  steelBlue: { backgroundColor: 'steelblue' },
  image: { width: 400, maxWidth: '100%', height: 300, resizeMode: 'contain' },
  container: {
    flexGrow: 1,
    marginTop: 8,
    backgroundColor: 'aliceblue',
  },
  box: {
    width: 50,
    height: 50,
  },
  label: {
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 24,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  button: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: 'oldlace',
    alignSelf: 'flex-start',
    marginHorizontal: '1%',
    marginBottom: 6,
    minWidth: '48%',
  },
  selected: {
    backgroundColor: 'coral',
    borderWidth: 0,
  },
  buttonLabel: {
    fontSize: 17,
    fontWeight: '500',
    color: 'coral',
  },
  selectedLabel: {
    color: 'white',
  },
});

export default OriginalAppScreen;
