import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import OriginalAppScreen from '../screens/OriginalAppScreen';
import ArticleListScreen from '../screens/ArticleListScreen';
import ArticleDetailScreen from '../screens/ArticleDetailScreen';

export type RootStackParamList = {
  Home: undefined;
  OriginalApp: undefined;
  ArticleList: undefined;
  ArticleDetail: { postId: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#2563eb',
    background: '#f6f8fc',
    card: '#ffffff',
    text: '#0f172a',
  },
};

export default function RootNavigator() {
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerTintColor: '#0f172a',
          headerShadowVisible: false,
          headerTitleStyle: { fontWeight: '600' },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: '#f6f8fc' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: '主页' }}
        />
        <Stack.Screen
          name="OriginalApp"
          component={OriginalAppScreen}
          options={{ title: '原始示例' }}
        />
        <Stack.Screen
          name="ArticleList"
          component={ArticleListScreen}
          options={{ title: '文章列表' }}
        />
        <Stack.Screen
          name="ArticleDetail"
          component={ArticleDetailScreen}
          options={{ title: '文章详情' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
