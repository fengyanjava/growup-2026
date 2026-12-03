# React Native 示例学习笔记

本笔记对应 `RNAwesomeProject` 的实际代码，随对话逐课补充。只记录已讲解内容；“已讲解”不代表学习者已经掌握。练习仅在明确要求时修改代码。

## 学习进度

| 内容 | 状态 |
| --- | --- |
| 应用入口与职责：index.js → App.tsx → RootNavigator.tsx | 已讲解，待反馈 |
| state（组件记住的数据）：方向按钮交互 | 用户要求跳过，待学习 |
| 组件拆分与 props（传入组件的数据及函数） | 已讲解 RequestFeedback 的属性复用；children 等待学习 |
| 页面跳转与路由名称 | 已讲解，待反馈 |
| 路由的 TypeScript 类型参数 | 已讲解 NativeStackScreenProps，待反馈 |
| 页面布局与安全区域 | 已讲解主页的内容边距与安全区域，待反馈 |
| fetch 与异步请求 | 已讲解列表请求、async/await 与响应解析，待反馈 |
| useRequest：请求结果与页面状态 | 已讲解，待反馈 |
| useEffect：发起请求与依赖数组 | 已讲解基本执行时机，待反馈 |
| useCallback 与重试触发 | 已讲解稳定函数引用、依赖选择、函数式状态更新及 attempt 依赖，待反馈 |
| 请求取消与清理函数 | 已讲解 AbortController、Effect 清理与取消后忽略结果，待反馈 |
| FlatList 文章列表 | 已讲解 data、renderItem、keyExtractor，待反馈；其他配置待学习 |
| 详情传参及按 ID 获取文章 | 已讲解，待反馈 |
| 加载/空/错误提示组件与重试按钮 | 已讲解 RequestFeedback 条件显示与按钮回调，待反馈 |
| 必要的交互测试 | 已讲解并运行列表失败后重试用例，待反馈；其他用例待学习 |
| 拓展：远程加载 Bundle | 已讲解开发/正式版区别、更新流程与本项目原生入口，待反馈；未实现 |
| 拓展：手动生成 Bundle | 已讲解并实际生成 Android/iOS 的 JS Bundle、资源与 Source Map，理解待反馈 |
| 拓展：多段列表与统一滚动 | 已讲解 SectionList、列表头及混合类型列表的选择，待反馈；未改页面 |
| 拓展：在 RN 中使用原生 View | 已讲解 Fabric 原生组件的声明、原生实现、注册与使用，待反馈；未接入 |
| 拓展：顶部导航栏按钮 | 已讲解 headerRight 与页面内 setOptions，待反馈；未改页面 |

## 第 1 课：应用如何找到第一个页面

日期：2026-12-01。状态：已讲解，理解与练习结论待学习者反馈。

本课问题：启动应用时，为什么看到“主页”？三个入口相关文件各负责什么？

### 1. index.js：登记应用的根组件

对应源文件：`index.js`、`app.json`。

```js
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
```

- `import` 表示从其他文件或库中引入代码。
- `name as appName` 表示把 `app.json` 的 `name` 引入后，在这里叫作 `appName`；当前值是 `RNAwesomeProject`。
- 组件是描述界面一部分的代码；这里的 `App` 是整个 React 界面的根组件。
- `AppRegistry` 是 RN 提供的应用注册入口。此处把应用名称与获取 `App` 的函数关联起来，供原生应用启动 React 界面时使用。
- `() => App` 是一个返回 `App` 的函数，注册时传入它，并没有在这里写 `App()` 直接调用组件。

### 2. App.tsx：放置应用级配置

对应源文件：`App.tsx`。

```tsx
export default function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <StatusBar barStyle="dark-content" />
      <RootNavigator />
    </SafeAreaProvider>
  );
}
```

- `export default` 把该函数作为这个文件的默认导出，供其他文件引入。
- 函数组件通过 `return` 描述要显示的界面；这种类似标签的写法叫 JSX。
- `SafeAreaProvider` 提供安全区域信息，例如屏幕缺口、底部手势区域占用的空间；`initialWindowMetrics` 提供初始测量信息。页面如何使用它，留到布局课讲。
- `SafeAreaProvider` 本身不会自动给所有页面加上避让边距。
- `StatusBar` 配置系统顶部显示时间、电量等内容的状态栏；`dark-content` 指定深色文字和图标。
- `<RootNavigator />` 把页面导航部分放进应用。

### 3. RootNavigator.tsx：登记页面，指定初始页面

对应源文件：`src/navigation/RootNavigator.tsx`，重点是 `initialRouteName` 和 `Home` 的页面登记。

以下是实际代码的节选，省略了主题、公共标题栏配置和其他三个页面：

```tsx
<Stack.Navigator initialRouteName="Home">
  <Stack.Screen
    name="Home"
    component={HomeScreen}
    options={{ title: '主页' }}
  />
</Stack.Navigator>
```

- 导航负责管理当前显示的页面以及页面之间的切换；实际代码还用 `NavigationContainer` 包住 `Stack.Navigator`。
- `Stack` 是“栈”，可以先想成叠起来的页面：打开新页面放上面，返回时移走上面一页。
- `initialRouteName="Home"` 指定导航首次初始化时的页面。
- `name="Home"` 是导航识别页面的名称，称为路由名。
- `component={HomeScreen}` 指定这个路由显示的页面组件。
- `title: '主页'` 设置导航标题栏的文字；主页中的两个入口由 `HomeScreen.tsx` 绘制。
- 原始示例、文章列表、文章详情也在同一导航器中登记；登记页面不等于首次启动时同时显示全部页面。

### 本课回顾

```text
index.js：登记根组件 App
  → App.tsx：描述应用外层结构，包含 RootNavigator
    → RootNavigator.tsx：初始路由为 Home
      → HomeScreen.tsx：显示主页内容和两个入口
```

这是职责和界面组成关系的简图，不是要求手动依次调用这些函数。

### 学习者疑问与理解

- 已知背景（来自学习请求）：刚入门 RN；此前问过 Expo、npm/npx、开发工具、源码跳转、flex: 1、AppBar、安全区域和 Metro。本笔记不据此标记这些内容已经掌握。
- 本课具体疑问：待反馈。
- 学习者自己的理解：待反馈。

### 本课思考题

如果希望应用首次打开就显示“文章列表”，而不是“主页”，应该改哪个文件中的哪项配置？只需回答，不需要改代码。

- 学习者回答：待反馈。
- 练习结论：待反馈后记录。

## 第 2 课：主页按钮如何打开文章列表

日期：2026-12-01。状态：已讲解，理解与练习结论待反馈。

学习节奏调整：学习者要求跳过方向按钮与 state，转向页面跳转。方向按钮内容未作为已讲授课程保留。第 1 课思考题未作答，继续保留待反馈。

对应源文件：`src/screens/HomeScreen.tsx`、`src/navigation/RootNavigator.tsx`。

本课问题：点击主页的“文章列表”，应用如何知道要显示哪个组件？

### 1. 导航器登记路由名称与页面组件的对应关系

`RootNavigator.tsx` 中的实际代码：

```tsx
<Stack.Screen
  name="ArticleList"
  component={ArticleListScreen}
  options={{ title: '文章列表' }}
/>
```

路由是导航用来识别页面的记录。这里 `ArticleList` 是路由名，`ArticleListScreen` 是对应的页面组件，`文章列表` 是顶部导航标题栏显示的文字。调用导航时使用路由名。

### 2. 页面从导航器收到 navigation

`HomeScreen.tsx` 中的实际函数声明：

```tsx
export default function HomeScreen({ navigation }: Props) {
```

`HomeScreen` 被登记为导航器的页面组件，因此导航器向它传入 `navigation`。它是一个包含页面跳转、返回等方法的对象。`{ navigation }` 表示从传入的属性对象中取出该字段；`: Props` 是 TypeScript 的类型标注，具体类型参数留待后续学习。

### 3. 点击时按路由名跳转

以下节选自“文章列表”入口，省略样式、辅助功能属性和其他内部内容：

```tsx
<Pressable onPress={() => navigation.navigate('ArticleList')}>
  <Text style={styles.cardTitle}>文章列表</Text>
</Pressable>
```

- `Pressable` 是 RN 中能响应按压的组件，`Text` 用来显示文字。
- `onPress` 接收按下时执行的函数。
- `() => navigation.navigate('ArticleList')` 表示点击后才执行跳转。
- `navigate('ArticleList')` 使用已登记的路由名找到对应页面。从本示例主页进入后，文章列表出现在主页上方，导航标题栏出现返回入口，返回可回到主页。

```text
点击文章列表入口
  → 执行 onPress 函数
  → navigation.navigate('ArticleList')
  → 导航器找到 ArticleListScreen
  → 显示文章列表页面
```

### 学习者疑问与理解

- 明确偏好：本次跳过方向按钮与 state。
- 本课具体疑问：`navigation` 是怎么来的？`type Props = NativeStackScreenProps<RootStackParamList, 'Home'>` 是什么意思？已在下面补充讲解。
- 学习者自己的理解：待反馈。

### 本课思考题

在 `navigation.navigate(...)` 中，应该传 `'ArticleList'` 还是 `'文章列表'`？为什么？只需回答，不需要改代码。

- 学习者回答：待反馈。
- 练习结论：待反馈后记录。

### 补充：navigation 的来源与 Props 类型

日期：2026-12-01。状态：已针对学习者疑问讲解，理解待反馈。

核心区别：`navigation` 是 React Navigation 在运行时通过 props 传给页面的对象；`Props` 是 TypeScript 对这些属性的类型描述，本身不会创建或传递导航对象。

在 `RootNavigator.tsx` 中，`HomeScreen` 被登记为 `Home` 对应的页面组件。已核对项目本地安装的 React Navigation 源码，`node_modules/@react-navigation/core/src/SceneView.tsx` 渲染页面的相关代码是：

```tsx
<ScreenComponent navigation={navigation} route={route} />
```

显示主页时，这里的 `ScreenComponent` 就是已登记的 `HomeScreen`。因此可以把它理解为导航库替我们给 `HomeScreen` 传入了 `navigation` 和 `route` 两项 props（属性）。前者提供跳转、返回等操作，后者描述当前路由，包括名称及传入参数。

项目写法：

```tsx
export default function HomeScreen({ navigation }: Props) {
```

为了说明取值方式，可以等价地理解为：

```tsx
export default function HomeScreen(props: Props) {
  const navigation = props.navigation;
  // 原页面内容……
}
```

`{ navigation }` 是对象解构，只取需要使用的字段；页面没有取出 `route`，不表示导航库没有传它。

类型定义：

```tsx
type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;
```

- `type Props = ...`：给右边的类型起一个别名 `Props`。
- `NativeStackScreenProps`：Native Stack 导航库提供的页面属性类型，主要包含 `navigation` 和 `route`。
- 尖括号中的是类型参数（泛型参数），用于把通用类型具体化：第一个指定整个导航器的路由与参数表，第二个指定当前页面的路由名。
- `'Home'` 表示当前页面是 Home，不会把可跳转的目标限制成 Home。

`RootStackParamList` 在项目中的定义：

```tsx
export type RootStackParamList = {
  Home: undefined;
  OriginalApp: undefined;
  ArticleList: undefined;
  ArticleDetail: { postId: number };
};
```

`undefined` 在这里表示该路由不需要传参数；详情页则要求包含数字 `postId` 的对象。用这些类型信息，编辑器和 TypeScript 能提示可用路由名并检查参数。例如下面是说明用途的代码，不是对业务的修改：

```tsx
navigation.navigate('ArticleList');                  // 参数符合要求
navigation.navigate('ArticleDetail', { postId: 7 }); // 参数符合要求
navigation.navigate('ArticleDetail');               // 类型检查会报缺少参数
```

类型标注在编译时被移除；实际运行时能收到 `navigation`，依靠的是导航库渲染页面时传入对象。类型约束不能替代运行时的数据校验。

补充思考题：`NativeStackScreenProps<RootStackParamList, 'Home'>` 里的 `'Home'` 表示当前页面还是跳转目标？学习者回答与结论均待反馈。

## 第 3 课：主页怎样留出安全区域与内容边距

日期：2026-12-01。状态：已讲解，理解与练习结论待反馈。学习者要求继续下一课；上一课思考题尚未作答，不标记已经掌握。

对应源文件：`App.tsx`、`src/screens/HomeScreen.tsx`、`src/navigation/RootNavigator.tsx`。

本课问题：主页为什么不紧贴屏幕左右边缘，底部又如何避开系统手势区域？

### 1. 取得安全区域信息

`HomeScreen.tsx` 的实际代码：

```tsx
const insets = useSafeAreaInsets();
```

`insets` 表示上、下、左、右四边需要避让的距离，字段是 `top`、`bottom`、`left`、`right`。它们随设备和屏幕方向等情况变化，不能把某台手机上的数值当成常量。

前面已讲过，`App.tsx` 中的 `SafeAreaProvider` 向后代提供这些信息；页面调用 `useSafeAreaInsets()` 读取。Provider 提供数据，页面仍需决定如何使用数据设置布局。

### 2. 把系统避让距离和设计留白相加

`HomeScreen.tsx` 的实际节选：

```tsx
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
```

`padding` 是内边距，即容器边缘到内部内容之间的留白。以左侧为例，`insets.left` 用于避让系统区域，`20` 是页面额外安排的视觉留白。它们使用 RN 布局中的逻辑单位，不是图片中的物理像素。

仅用于计算的假设例子：如果设备的 `insets.bottom` 是 `34`，那么这段代码设置的底部内边距就是 `34 + 24 = 58`；如果是 `0`，仍会保留 `24`。这些是假设值，不是测得当前设备的数据。

底部内边距属于可滚动内容的一部分；滚动到底部时，最后的内容后面仍留有空间。

### 3. 为什么放在 contentContainerStyle 上

`ScrollView` 是可滚动的容器。可以把它理解为“外面的可见窗口”和“里面能滚动的内容”：

- `style` 设置外层滚动视图本身的样式。
- `contentContainerStyle` 设置包住内部内容的容器样式。

项目把这些 padding 设置在 `contentContainerStyle` 上，让文字和卡片等内容统一获得边距。

样式数组中的 `styles.content` 对应：

```tsx
content: { paddingTop: 32 },
```

数组中的样式按顺序合并，后面的相同属性覆盖前面的属性。这里 `paddingTop` 与左右、底部 padding 是不同属性，所以最终一起生效。

当前项目的 Native Stack 显示默认的非透明导航标题栏，由导航器安排顶部页面区域；主页的 `paddingTop: 32` 是页面内容在标题栏下方的额外留白，没有再加 `insets.top`。以后若隐藏标题栏或让标题栏透明，需要重新考虑顶部避让，不能机械照搬。

### 学习者疑问与理解

- 本课具体疑问：待反馈。
- 学习者自己的理解：待反馈。

### 本课思考题

假设某台设备的 `insets.bottom` 为 `0`，主页设置的底部内边距是多少？为什么还有这部分留白？只需回答，不需要改代码。

- 学习者回答：待反馈。
- 练习结论：待反馈后记录。

## 第 4 课：文章数据怎样从接口取回来

日期：2026-12-01。状态：已讲解，理解与练习结论待反馈。学习者要求继续下一课；此前未回答的思考题继续保留待反馈。

对应源文件：`src/api/articles.ts`。调用入口可对照 `src/screens/ArticleListScreen.tsx` 的 `useRequest(getArticles)`；如何启动请求和管理页面状态留到后续课程。

本课问题：请求文章列表时，代码如何发出网络请求、判断响应，再得到可供页面使用的数据？

### 1. 列表请求指定接口路径与结果类型

```ts
export function getArticles(signal: AbortSignal) {
  return request<Article[]>('/posts', signal);
}
```

`getArticles` 调用共用的 `request` 函数，请求路径是 `/posts`。文件中的 `baseUrl` 是 `https://jsonplaceholder.typicode.com`，拼接后的地址是 `https://jsonplaceholder.typicode.com/posts`。

`Article` 是文件中定义的一篇文章的数据类型，包含 `id`、`userId`、`title`、`body`；`Article[]` 表示文章数组。尖括号在这里把预期的结果类型交给 `request`，不参与网络请求，也不自动校验接口实际返回的内容。

`signal` 是控制请求取消的信号，本课先知道它被传给请求即可，具体取消流程待学习。

### 2. fetch 发请求，await 等结果

实际代码的函数声明与请求语句节选：

```ts
async function request<T>(path: string, signal: AbortSignal): Promise<T> {
```

```ts
response = await fetch(`${baseUrl}${path}`, { signal });
```

- `fetch` 发起网络请求，返回 Promise。没有指定 `method` 时，默认使用 GET，即向服务器读取数据。
- Promise 表示一个异步任务最终成功的结果或失败的原因；网络结果不会在调用瞬间就得到。
- `async` 表示这是一个异步函数，调用它会得到 Promise，函数内部可以使用 `await`。
- `await` 暂停当前异步函数的后续执行，等待任务完成；不会让整个应用的 JavaScript 执行和界面交互都停下来。
- `T` 是结果类型的占位符；`getArticles` 调用时把它指定为 `Article[]`，因此预期返回类型是 `Promise<Article[]>`。

`response` 是 HTTP 响应对象，包含状态码等信息；此时还需要读取和解析响应正文，才得到文章数组。

### 3. 检查 HTTP 状态，再解析 JSON

实际代码节选（完整代码在此之前另有 404 的专门处理）：

```ts
if (!response.ok) {
  throw new Error(`请求失败（${response.status}），请稍后重试。`);
}
return response.json();
```

`response.ok` 表示状态码是否在 200–299 范围内。`throw new Error(...)` 抛出错误，让这次异步调用以失败结束。

请求断网等情况时，`fetch` 可能直接失败；服务器返回 404、500 等 HTTP 错误状态时，`fetch` 通常仍能交回响应对象，因此代码还需要检查状态。项目在 `try/catch` 中把网络失败转换为中文提示，并对取消请求保留原错误；详细错误处理留待后续学习。

JSON 是接口传输数据的一种文本格式。`response.json()` 异步读取响应正文并解析为 JavaScript 数据，本例预期得到文章数组。它也返回 Promise；外层 `async` 函数直接返回它，会承接它最终的成功结果或失败原因，因此本处没有再写 `await` 也可以。

```text
getArticles(signal)
  → request<Article[]>('/posts', signal)
  → fetch 发请求
  → await 等待响应
  → 检查 HTTP 状态
  → response.json() 读取并解析正文
  → 请求最终成功得到文章数组，或失败交回错误
```

本课只讲数据获取；请求完成后怎样让页面刷新，尚未讲解。没有改业务实现或实际调用外部接口。

### 学习者疑问与理解

- 本课具体疑问：待反馈。
- 学习者自己的理解：待反馈。

### 本课思考题

服务器返回 HTTP 500 时，`fetch` 一定会直接进入 `catch` 吗？项目靠哪项检查识别这类失败？只需回答，不需要改代码。

- 学习者回答：待反馈。
- 练习结论：待反馈后记录。

## 第 5 课：请求结果如何变成页面上的加载、成功与错误

日期：2026-12-01。状态：已讲解，理解与练习结论待反馈。学习者要求继续下一课；此前未回答的思考题继续保留待反馈。此前跳过的方向按钮课程仍保留跳过状态，本课只结合文章请求简要介绍必要的状态概念。

对应源文件：`src/hooks/useRequest.ts`、`src/screens/ArticleListScreen.tsx`。

本课问题：`getArticles` 获取了数据以后，页面为什么能从“正在加载文章…”切换成文章列表？

### 1. 页面把请求函数交给 useRequest

```tsx
const { state, retry } = useRequest(getArticles);
```

`useRequest` 是项目自己定义的自定义 Hook。Hook 是以 `use` 开头、供 React 组件或其他 Hook 调用的函数，用于使用状态、Effect 等能力；本项目把请求过程复用到列表和详情页。这里传入的是 `getArticles` 函数本身，没有写 `getArticles()`，因此这一步传参本身没有直接调用它。

`useRequest` 接收的参数名叫 `load`。对于列表页，后续调用 `load(signal)` 就是在调用传入的 `getArticles(signal)`。返回的 `state` 表示请求当前情况，`retry` 是重试函数，具体实现留待重试课。

### 2. 首次渲染先提供 loading 状态

`useRequest.ts` 中的实际代码：

```tsx
const [state, setState] = useState<RequestState<T>>({ status: 'loading' });
```

state（状态）是 React 为组件记住的数据。`state` 读取当前请求情况，`setState` 用来请求更新它，并让使用这个 Hook 的组件重新渲染。初始状态是 `{ status: 'loading' }`。

`RequestState<T>` 定义了三种形态：

| status | 同时保存的内容 | 页面用途 |
| --- | --- | --- |
| loading | 无结果数据 | 显示加载提示 |
| success | data | 显示文章内容 |
| error | message | 显示错误提示 |

### 3. useEffect 发起请求，回调更新状态

Effect 是在组件渲染提交后运行的任务，常用于发起网络请求等与外部系统交互的工作。本项目把请求放进 `useEffect`，没有直接在组件函数主体中发请求。

列表页面首次挂载后，Effect 执行，创建取消控制器、设置 loading 状态，然后调用 `load(controller.signal)`。其中成功分支的实际代码：

```tsx
load(controller.signal)
  .then(data => {
    if (!controller.signal.aborted) {
      setState({ status: 'success', data });
    }
  })
```

`.then(...)` 注册成功时执行的函数，`data` 是前一课请求最终得到的文章数组。未取消时，把状态更新为 success 并保存数据。后面的 `.catch(...)` 处理失败，未取消时保存 error 状态和 message。`signal.aborted` 及清理函数的具体取消机制留待下一课。

Effect 的依赖数组是 `[load, attempt]`：首次挂载后运行；以后渲染时，如果其中某项与上次相比变化，也会重新运行。`load` 在列表页是从模块中引入的 `getArticles`，引用稳定；单纯更新请求的 `state` 不会改变这两个依赖，因此不会仅因为显示了成功或失败就不断重复请求。`attempt` 与重试有关，留待后续讲解。

### 4. 页面根据状态决定返回哪段界面

`ArticleListScreen.tsx` 中的实际代码：

```tsx
if (state.status === 'loading') {
  return <RequestFeedback loading />;
}
if (state.status === 'error') {
  return <RequestFeedback message={state.message} onRetry={retry} />;
}
```

`RequestFeedback` 是项目中的提示组件。执行到某个 `return` 时，本次页面函数就结束；加载中只返回加载提示，失败则返回错误提示，成功才继续返回下方 `FlatList`，将 `state.data` 作为文章数据。

```text
首次渲染：state 是 loading → 显示加载提示
  → 挂载后的 Effect 发起请求
  → 请求成功：setState 保存 success 和 data
  → 页面重新渲染：返回文章列表
```

失败时则更新为 error，重新渲染后显示错误提示。本课尚未展开请求取消、重试实现及 FlatList 的配置。

### 学习者疑问与理解

- 本课具体疑问：待反馈。
- 学习者自己的理解：待反馈。

### 本课思考题

`state.status` 为 `loading` 时，页面会不会继续执行下面返回 `FlatList` 的代码？为什么？只需回答，不需要改代码。

- 学习者回答：待反馈。
- 练习结论：待反馈后记录。

### 补充：解析 useCallback 与 retry

日期：2026-12-01。学习者疑问：`const retry = useCallback(() => setAttempt(value => value + 1), []);` 中的 `useCallback` 如何理解？状态：已讲解，理解待反馈。

对应源文件：`src/hooks/useRequest.ts`；按钮调用可对照 `src/screens/ArticleListScreen.tsx` 和 `src/components/RequestFeedback.tsx`。

实际代码：

```tsx
const [attempt, setAttempt] = useState(0);
const retry = useCallback(() => setAttempt(value => value + 1), []);
```

可以先把传入的函数单独展开理解（仅为讲解，没有修改业务代码）：

```tsx
const retry = () => {
  setAttempt(value => value + 1);
};
```

调用 `retry()` 时，使用 `setAttempt` 把 attempt 加一。内部的 `value => value + 1` 是函数式状态更新：把计算新状态的函数交给 React，React 会以待更新的上一状态为输入调用它。`value` 是这个函数自定义的参数名，不是按钮事件参数。

`attempt` 初始为 0，连续两次重试后依次变成 1、2。Effect 的依赖数组包含 `[load, attempt]`，因此 attempt 改变后，Effect 会重新发请求。retry 本身没有直接调用 fetch。

`useCallback` 的形式是：

```tsx
const fn = useCallback(函数, 依赖数组);
```

React 会保留传入的函数引用；后续渲染时，只要依赖数组各项没有变化，就返回之前保留的函数。函数引用可以理解为函数对象的身份；两次写出的箭头函数即使代码相同，通常也是两个不同对象。

对于本例，`useCallback` 让重渲染前后的 retry 保持相同的函数引用，便于把它作为属性传给错误提示组件。它缓存的是函数引用，不会在渲染时替用户调用 retry，也不会缓存重试执行结果。每次渲染仍会求值传入的箭头函数表达式，依赖未变时 React 返回已缓存的函数引用。

空依赖数组 `[]` 表示这个回调没有需要随渲染变化而更新的依赖；在正常持续挂载、缓存保留的情况下继续复用该函数。它不表示只允许调用一次，用户每次点击按钮都可以执行它。

这里可以用 `[]`，因为回调没有直接读取 attempt，而是用函数式更新取得上一状态；setAttempt 是 React 提供的稳定更新函数，不需要加入依赖。将回调改为直接读取 attempt 的写法时，就必须重新考虑依赖，不能仍照搬空数组。

本项目调用关系：

```text
点击“重试”按钮（onPress={onRetry}）
  → 执行传入的 retry
  → setAttempt(value => value + 1)
  → attempt 改变，页面重新渲染
  → Effect 的依赖发生变化
  → 再次发起请求
```

在这段代码中，即使用普通函数定义 retry，重试功能也能工作；useCallback 主要提供稳定的函数引用。仅稳定函数引用本身，不保证接收它的子组件一定跳过重新渲染。

补充思考题：`useCallback` 的依赖数组为 `[]`，用户连续点击两次重试，retry 会只执行一次吗？假设初始 attempt 为 0，执行两次后是多少？学习者回答与结论均待反馈。

### 补充：useCallback 的依赖数组什么时候需要填值

日期：2026-12-01。学习者疑问：useCallback 什么场景下需要依赖数组？状态：已讲解，理解待反馈。

核心规则：使用 useCallback 时填写依赖数组；如果回调读取了组件中的 props、state，或组件函数内定义且会随渲染变化的局部值、函数，需要把用到的响应式值列入依赖。没有这些依赖时可以是 `[]`。遗漏被读取的依赖可能让保留的函数继续使用旧渲染中的值，这叫旧闭包问题；闭包可以先理解为函数记住了创建时所在作用域里的变量。

实际代码来自 `src/screens/ArticleDetailScreen.tsx`：

```tsx
const { postId } = route.params;
const load = useCallback(
  (signal: AbortSignal) => getArticle(postId, signal),
  [postId],
);
```

load 需要使用当前页面的 postId，因此依赖中列出 postId。假设同一个已挂载的详情页从 postId 为 7 更新到 42，依赖变化后 useCallback 返回本次渲染传入的新函数，后续调用会使用 42。若错误地使用 `[]`，保留的函数可能继续使用最初的 7。这里强调同一个页面实例中的参数更新，不是新打开的页面实例必然共享旧回调。

本例中不需要把 signal 加入依赖：它是调用 load 时传入的参数。getArticle 是在组件外从模块中引入的稳定函数，也无需作为组件响应式依赖。

依赖改变时，useCallback 更新返回的函数引用，不会自行调用该函数。项目中 useRequest 的 Effect 依赖 `[load, attempt]`，load 改变后该 Effect 才会重新执行并发起请求。

与前面的 retry 对照，如果直接读取 attempt，说明用的写法如下，没有改动业务：

```tsx
const retry = useCallback(() => setAttempt(attempt + 1), [attempt]);
```

项目实际采用函数式更新：

```tsx
const retry = useCallback(() => setAttempt(value => value + 1), []);
```

第一种直接读取 attempt，因此需要依赖 attempt；第二种由 React 把上一状态传给更新函数，不直接读取外层 attempt。React 提供的 setAttempt 引用稳定，可以省略。

如果回调读取多个响应式值，就应全部列出。依赖用于保证回调使用正确的数据，不能为了让函数保持不变而省略实际依赖。

思考题：详情页的 useCallback 使用 `[postId]`，postId 改变时，是 useCallback 直接发请求，还是它先返回新的 load，再由依赖 load 的 Effect 发请求？学习者回答与结论均待反馈。

## 第 6 课：离开页面或切换请求时，旧请求怎样取消

日期：2026-12-01。状态：已讲解，理解与练习结论待反馈。学习者要求继续下一课；此前未回答的思考题继续保留待反馈。

对应源文件：`src/hooks/useRequest.ts`、`src/api/articles.ts`。项目已有卸载时取消请求的测试，位于 `__tests__/App.test.tsx`；本课未运行或修改测试。

本课问题：页面不再需要一个请求时，如何取消它，并避免它稍后完成时影响页面？

### 1. 每轮 Effect 创建自己的取消控制器

`useRequest.ts` 中的实际代码节选：

```tsx
const controller = new AbortController();
```

```tsx
load(controller.signal)
```

`AbortController` 是控制取消操作的对象，`controller.signal` 是传给请求的取消信号。它在每次 Effect 执行时重新创建，因此各轮请求分别拥有自己的控制器。

列表页调用链是 `load(controller.signal)` → `getArticles(signal)` → `request('/posts', signal)`。`articles.ts` 最终把同一个信号交给 fetch：

```ts
response = await fetch(`${baseUrl}${path}`, { signal });
```

有了这条传递链，调用控制器的 `abort()` 才能通知这次 fetch 取消进行中的工作。

### 2. Effect 的返回函数负责清理

`useRequest.ts` 的实际代码：

```tsx
return () => controller.abort();
```

这里 return 的是一个函数。Effect 执行到这一行时，是把清理函数交给 React 保存，没有马上调用 abort。

React 在以下时机执行这个清理函数：

- 使用该 Hook 的组件卸载，即从界面树中移除时。
- `[load, attempt]` 中的依赖变化，准备重新执行 Effect 时，先清理上一轮，再启动下一轮。

因此离开详情页并将它从导航栈移除时，可以取消其未完成的请求；重试或同一个页面的文章 ID 更新时，也会先取消旧请求，再创建新控制器发起下一轮请求。

导航到另一个页面不总等于卸载。例如列表上方打开详情时，列表通常仍保留在导航栈中；单纯被覆盖或失去焦点不触发这段卸载清理。清理时机应根据组件是否卸载或 Effect 依赖是否变化来判断。

### 3. 取消后不再使用这轮结果

成功分支中的实际代码：

```tsx
if (!controller.signal.aborted) {
  setState({ status: 'success', data });
}
```

`signal.aborted` 表示这轮请求是否已被标记取消；初始为 false，调用 abort 后为 true。前面的 `!` 表示取反，所以只有未取消时才保存成功结果。

失败分支也有同样的检查。取消常会导致异步调用失败，代码会忽略被取消请求的错误，不向用户显示一条多余的加载失败提示。`articles.ts` 在检测到 signal 已取消时保留原错误，随后由 Hook 根据取消状态决定忽略。

两部分共同完成生命周期处理：abort 通知请求停止，状态检查避免已取消的一轮在异步回调中继续更新页面。即使某个 load 实现没有响应取消信号、旧结果仍然返回，Hook 的检查也能忽略它。

以同一个详情页从文章 7 更新到文章 42 为例：

```text
文章 ID 改变 → load 引用改变
  → 清理旧 Effect，取消文章 7 的请求
  → 新 Effect 创建新控制器，请求文章 42
  → 旧请求随后完成或报错：发现已取消，忽略
  → 新请求成功：保存文章 42 的数据
```

### 学习者疑问与理解

- 本课具体疑问：待反馈。
- 学习者自己的理解：待反馈。

### 本课思考题

`return () => controller.abort()` 是在 Effect 第一次执行到这里时立刻取消请求，还是交给 React 在清理时执行？只需回答，不需要改代码。

- 学习者回答：“不会马上取消”，并要求详细解释运行机制。
- 练习结论：已正确判断不会立即取消；React 如何保存、调用清理函数及闭包机制，见下面补充。尚未据此标记整课已经掌握。

### 补充：清理函数从返回到执行的运行机制

日期：2026-12-01。状态：针对学习者追问补充讲解，机制理解待进一步反馈。

对应源文件：`src/hooks/useRequest.ts`。另已核对本地 React Native 渲染器 `node_modules/react-native/Libraries/Renderer/implementations/ReactFabric-dev.js` 的 `callCreate`、`callDestroy`、`updateEffectImpl` 和 `areHookInputsEqual`，用于验证下述说明；以下简化代码不是对依赖或业务源码的改动。

#### 1. useEffect 收到的是一个函数

把项目代码只保留必要结构，可理解为：

```tsx
useEffect(() => {
  const controller = new AbortController();
  load(controller.signal);

  return () => controller.abort();
}, [load, attempt]);
```

组件渲染过程中，useEffect 登记外层回调及依赖；React 提交界面后，在 Effect 处理阶段调用这个回调。外层回调可以称为 setup（建立本轮任务的函数）。

#### 2. setup 返回函数对象，没有调用函数

```tsx
const cleanup = () => controller.abort();
return cleanup;
```

这与项目的 `return () => controller.abort()` 等价：创建并返回一个函数对象，函数体中的 abort 尚未执行。只有调用 cleanup，才会执行 abort。

这处 return 结束的是传给 useEffect 的外层回调，不是结束整个 useRequest；`return { state, retry }` 则属于 useRequest 本身，二者层级不同。

#### 3. 网络请求没有阻塞 setup 返回

项目的 `load(...).then(...).catch(...)` 发起异步工作并登记成功、失败回调，没有等待网络完成才往下执行。setup 会继续走到 return，把 cleanup 返回给 React；网络仍可在等待结果。

因此 setup 执行结束、网络请求完成、cleanup 执行，是不同事件。请求完成本身不会要求 React 调用 cleanup。

#### 4. React 将返回值保存在这项 Effect 的记录中

可以用概念伪代码理解 React 的工作：

```js
effectRecord.cleanup = setup();

// 之后，卸载或需要重跑这项 Effect 时：
effectRecord.cleanup();
```

setup 的返回值正是函数，因此保存的 cleanup 能在稍后调用。保存位置与调用时机由 React 的 useEffect 机制管理；JavaScript 的 return 自身只负责把值交给调用者。

React 渲染时逐项比较前后依赖，使用 Object.is 判断。依赖不变时，保留本轮 Effect 的清理安排；依赖变化并提交后，先调用旧 cleanup，再运行新 setup。组件卸载时也调用保存的 cleanup。

本项目单纯 setState 更新 loading、success 或 error，不会改变 load 和 attempt，因此普通结果更新不会引发取消。点击 retry 改变 attempt，或详情参数改变而产生新 load，才需要清理并重跑。

#### 5. 闭包使 cleanup 能找到本轮 controller

每次 setup 都创建一个局部 controller；返回的 cleanup 以及 then/catch 回调，会保留对同一轮 controller 的引用。这种函数保留其创建环境中变量的机制叫闭包。

```text
第 1 轮 setup：controller A → 请求 A、cleanup A、结果回调 A
依赖改变：调用 cleanup A → controller A.abort()
第 2 轮 setup：controller B → 请求 B、cleanup B、结果回调 B
```

cleanup A 仍引用 controller A，新一轮不会让它改为引用 B。因此它只取消旧请求；A 的结果回调再检查 A.signal.aborted 时，会知道这一轮已经被取消。

补充思考题：请求成功后调用 setState，页面重新渲染，但 load 和 attempt 都没变，这时 React 会调用旧 cleanup 吗？学习者回答与结论均待反馈。

## 第 7 课：FlatList 怎样把文章数组显示成列表

日期：2026-12-01。状态：已讲解，理解与练习结论待反馈。学习者要求继续下一课；此前未回答的思考题继续保留待反馈。

对应源文件：`src/screens/ArticleListScreen.tsx`。本课只围绕 data、renderItem、keyExtractor，其他列表配置与详情跳转后续再讲。

本课问题：请求成功拿到文章数组之后，FlatList 怎样知道要画哪些数据、每项长什么样，以及怎样识别每项？

### 1. 三个核心配置

以下保留核心配置，将实际可点击卡片简化成标题，只用于理解，没有改业务代码：

```tsx
<FlatList
  data={state.data}
  keyExtractor={item => String(item.id)}
  renderItem={({ item }) => (
    <Text numberOfLines={2} style={styles.title}>
      {item.title}
    </Text>
  )}
/>
```

| 配置 | 回答的问题 |
| --- | --- |
| data | 列表使用哪个数组？ |
| renderItem | 一项数据要显示成什么界面？ |
| keyExtractor | 每项数据的稳定身份是什么？ |

### 2. data 提供文章数组

请求成功后，`state.data` 是 `Article[]`。数组中的每个元素是一篇文章，带有 id、标题等字段。FlatList 根据该数组管理列表项目。

### 3. renderItem 描述一项的界面

FlatList 需要渲染某项时，会调用传入的 renderItem 函数，并传入包含 item、index 等字段的对象。item 是这一项的文章，index 是其在数组中的位置。

`({ item }) => ...` 使用对象解构取出 item，因此 item.title 就是本项文章的标题。renderItem 应返回这一项对应的界面描述。它是渲染回调，不是点击回调；不要把它理解为只在用户点击时调用，也不要假定每项只调用一次。

实际项目中 renderItem 返回 Pressable 卡片，卡片内部显示文章编号、标题、摘要和“阅读全文”。本课只用标题说明渲染方式，卡片点击传参留待后续讲解。

FlatList 对长列表采用窗口化渲染：管理可见区域及附近的一部分内容，随着滚动调整渲染范围，而非要求整个数组的全部行始终保留在界面树中。

### 4. keyExtractor 指定每项的身份

```tsx
keyExtractor={item => String(item.id)}
```

key 是 React 跟踪列表项目的标识，需在该列表内唯一，并对同一项保持稳定。项目使用文章自身的 id，转换成字符串。例如文章 id 为 42，key 就是 `'42'`；它移到数组中的其他位置时，身份仍是 `'42'`。

这个 key 与界面上的文章编号文字分别承担不同职责：key 用于跟踪列表项目，编号文字用于展示给用户。数组下标会随着插入、删除、排序变化，所以本项目采用文章 id 来表达身份。

### 学习者疑问与理解

- 本课具体疑问：待反馈。
- 学习者自己的理解：待反馈。

### 本课思考题

假设文章 id 为 42，原来在数组第二项，排序后变成第一项。本项目给它生成的 key 应该变化吗？为什么？只需回答，不需要改代码。

- 学习者回答：待反馈。
- 练习结论：待反馈后记录。

## 第 8 课：点击文章后，ID 怎样传到详情页

日期：2026-12-01。状态：已讲解，理解与练习结论待反馈。学习者要求继续下一课；此前未回答的思考题继续保留待反馈。

对应源文件：`src/screens/ArticleListScreen.tsx`、`src/screens/ArticleDetailScreen.tsx`、`src/navigation/RootNavigator.tsx`、`src/api/articles.ts`。

本课问题：点击某一张文章卡片后，详情页怎样知道用户选择了哪篇文章，并请求对应的数据？

### 1. 列表点击时把文章 ID 作为路由参数传入

`ArticleListScreen.tsx` 的实际代码：

```tsx
onPress={() =>
  navigation.navigate('ArticleDetail', { postId: item.id })
}
```

`navigate` 第一个参数是目标路由名称；第二个参数是传给目标页面的路由参数对象。这里 item 是当前卡片对应的文章，item.id 是它的文章 ID。

例如 item.id 为 42，实际传入的是 `{ postId: 42 }`。postId 是参数名称，两端必须使用一致的名称；42 是用户选中的文章身份，与文章位于数组第几项无关。

### 2. 详情页从 route.params 读取参数

`ArticleDetailScreen.tsx` 的实际代码：

```tsx
export default function ArticleDetailScreen({ route }: Props) {
  const { postId } = route.params;
```

导航库将当前路由信息作为 route 属性传给页面。route.params 包含上一步传入的参数对象；解构 postId 等价于读取 `route.params.postId`。

对应路由类型是 `RootStackParamList` 中的 `ArticleDetail: { postId: number }`；详情页面使用 `NativeStackScreenProps<RootStackParamList, 'ArticleDetail'>` 作为 Props 类型。因此编辑器知道这里要求数字 postId，并能检查导航调用和页面读取方式。类型检查不会替代实际的数据校验。

### 3. 将 postId 接到请求函数上

详情页实际代码：

```tsx
const load = useCallback(
  (signal: AbortSignal) => getArticle(postId, signal),
  [postId],
);
const { state, retry } = useRequest(load);
```

useRequest 按约定调用 `load(signal)`；load 则把详情页读到的 postId 与 signal 一起交给 getArticle。这里的 useCallback 与依赖数组已在之前的追问中讲解，本课将它接回完整的数据流。

`articles.ts` 中的实际代码：

```ts
export function getArticle(postId: number, signal: AbortSignal) {
  return request<Article>(`/posts/${postId}`, signal);
}
```

如果 postId 为 42，请求路径就是 `/posts/42`，结果预期是一篇 Article。成功后详情页从 state.data 读取文章，展示其标题、作者 ID 与正文。

本项目通过导航传入文章 ID，然后在详情页单独请求内容；没有把列表里的整篇文章对象通过路由传过去。

```text
点击 id 为 42 的文章卡片
  → navigate('ArticleDetail', { postId: 42 })
  → 详情页读取 route.params.postId
  → load(signal) 调用 getArticle(42, signal)
  → 请求 /posts/42
  → state.data 保存结果，详情页展示文章
```

### 学习者疑问与理解

- 本课具体疑问：待反馈。
- 学习者自己的理解：待反馈。

### 本课思考题

文章 id 为 42，位于数组第三项。点击它之后，详情页应该请求 `/posts/3` 还是 `/posts/42`？为什么？只需回答，不需要改代码。

- 学习者回答：待反馈。
- 练习结论：待反馈后记录。

### 补充：为什么详情页的 load 要依赖 postId

日期：2026-12-01。学习者疑问：仍不明白 `useCallback((signal) => getArticle(postId, signal), [postId])` 为什么需要 `[postId]`。状态：已换用逐轮执行的例子补充讲解，理解待反馈。

本次读取 `src/screens/ArticleDetailScreen.tsx` 时，发现本地依赖数组已变为 `[]`，本次仅修改笔记，保留该业务代码现状。前面课文展示的 `[postId]` 对应当时读取的版本，也是本问题所讨论的依赖写法。

`[postId]` 可以直接读为：“只有文章 ID 不变，才继续复用原来的 load；文章 ID 变了，就换成本次渲染中使用新 ID 的 load。”它是 React 决定是否复用函数的依据。

假设同一个已挂载详情页的参数从 7 更新成 42，组件会重新执行，并得到本次渲染的 postId：

| 时刻 | 使用 `[postId]` | 使用 `[]` |
| --- | --- | --- |
| 首次 postId 为 7 | 保留使用 7 的 load | 保留使用 7 的 load |
| 同一页面 postId 更新为 42 | 依赖从 7 变为 42，返回使用 42 的新 load | 依赖没有变化，继续返回使用最初 7 的旧 load |

关键点：每次渲染有自己的局部 postId；旧函数引用旧一轮的变量，不会因为新一轮出现了同名变量就自动改为读取新值。这是前面讲过的闭包机制。

首次打开页面时两种写法都能使用首次取得的 ID，因此初次正常显示不能说明 `[]` 能处理同一页面后续的 ID 更新。新创建的页面实例会有自己首次的 ID，不能与同一页面更新参数混为一谈。

在本项目中还要继续连接到 `useRequest`：其 Effect 依赖 `[load, attempt]`。postId 更新 → useCallback 返回新 load → Effect 发现 load 变化 → 清理旧请求并发起新请求。使用 `[]` 保留旧 load 时，仅参数变化通常不会触发这个 Effect；之后即使点击重试，旧 load 仍使用旧 ID。

postId 不变、仅加载状态变成成功或失败时，`[postId]` 使 load 保持稳定，请求结果引起的重渲染不会因此不断发请求。

补充思考题：假设 postId 一直是 42，只有请求状态从 loading 变为 success，使用 `[postId]` 时 load 会因为这次渲染而换成新函数吗？学习者回答与结论均待反馈。

### 补充：连续看两篇文章与同一个详情页更新参数的区别

日期：2026-12-01。学习者追问：“这个场景是指连续打开两个文章详情？”状态：已澄清，理解待反馈。

前面的依赖变化例子特指同一个详情页实例保留、其 postId 后来更新。页面实例可以先理解为某一次打开并仍存在的页面及其对应的状态和 Hook 记录；同一个组件函数能对应多次分别创建的页面实例。

当前项目常见路径是“列表 → 文章 7 详情 → 返回列表 → 文章 42 详情”。返回时文章 7 的详情从导航栈移除，再打开文章 42 会创建新的详情页实例。新实例独立初始化 Hook，因此即使依赖是 `[]`，也会首次拿到 42；旧详情实例保留的回调不会被新实例继续使用。

前面用来说明 `[postId]` 的则是假设场景：“详情页保留，在该页内更新参数，从文章 7 切换成文章 42”。例如将来增加在详情页内切换文章并更新当前路由参数的功能，才需要同一个实例根据变化的 postId 更新 load。当前示例没有这种切换按钮，不能把假设功能记作已实现。

因此，返回后重新打开另一篇文章不等于同一个详情页的 postId 更新；空依赖在当前常见操作中可能看不出问题。`[postId]` 仍用于准确声明回调所读取的可变路由参数，使参数更新时能正确工作。

本次只更新说明与笔记，没有修改本地仍为 `[]` 的业务实现。尚无新的练习回答。

### 澄清：当前项目中 postId 实际会不会变

日期：2026-12-01。学习者追问：“postId 怎么可能会变呢？”

重新搜索了 src 中的 postId、setParams、replaceParams、详情路由及初始参数使用位置。现有页面只有列表点击时传入 postId，详情读取该参数，没有在同一个详情页内更新它的代码。按当前已实现的正常操作，同一详情页实例的 postId 保持不变；学习者对此的判断符合实际代码。

此前多次用“同一个页面 ID 从 7 更新到 42”解释依赖，属于假设扩展，不能把它说成当前项目已经会发生的交互。应先承认现有流程中没有这种变化，再讲 React 允许参数更新的机制。

路由参数在机制上可以通过导航操作更新，例如详情页若取得 navigation，可主动调用 `navigation.setParams({ postId: 42 })`。已核对本地导航库的 setParams 类型说明，它更新当前路由参数。但当前项目没有这行操作，本次也未添加。

`[postId]` 声明回调实际读取了 postId，并不表示 postId 一定会变化。当前打开详情后，即使状态更新、点击重试，postId 仍是原来的值；`[postId]` 对应的 load 因此也会保持稳定。在当前路由流程及参数不变的前提下，使用 `[]` 通常不会造成文章 ID 错误。

当前理解结论：区分“框架允许改变路由参数”和“项目已有操作确实会改变参数”。不把未实现的参数更新场景作为当前必须修复的故障。业务代码未修改，本次补充无新的练习题。

### 补充：直接向 useRequest 传匿名函数为什么会重复请求

日期：2026-12-01。学习者尝试并询问：

```tsx
const { state, retry } = useRequest(
  (signal: AbortSignal) => getArticle(postId, signal),
);
```

本次实际读取 `ArticleDetailScreen.tsx`：上方仍定义了依赖 `[postId]` 的 load，但 useRequest 调用已改为直接传入上述匿名函数，因此上方缓存的 load 未被用于这次调用。本次保留业务代码，未启动该可能循环请求的版本；下面结论来自现有代码的执行机制分析。

问题不是 postId 需要变化，而是每次组件函数重新执行，这个箭头函数表达式都会产生新的函数对象。相同代码、相同 postId，并不能使两个函数对象成为同一个引用。

```js
const a = () => 42;
const b = () => 42;
a === b; // false
```

`useRequest` 将传入的函数叫作 load，Effect 依赖 `[load, attempt]`。此外，Effect 每轮都会执行：

```tsx
setState({ status: 'loading' });
```

即使原来已经是 loading，`{ status: 'loading' }` 也是新建的对象，React 比较状态对象引用时发现变化，会安排重新渲染。自定义 Hook 使用的状态属于调用它的组件，因此详情页函数会再次执行。

```text
第 1 次渲染：创建匿名函数 A，传给 useRequest
  → Effect 设置新的 loading 状态并发起请求 A
  → 状态更新使详情页重新渲染
第 2 次渲染：创建匿名函数 B，B 与 A 不同
  → Effect 的 load 依赖改变
  → 清理上一轮，取消请求 A
  → 再次设置新的 loading 状态，发起请求 B
  → 再次渲染、产生函数 C……
```

因此按当前 Hook 的实现，这会形成反复执行 Effect、更新状态、重新请求和取消的循环；不需要等网络成功或失败，也不需要 postId 发生变化。可能表现为持续加载、反复请求与取消，或出现更新层级过深的警告。

本项目适用的调用形式是使用稳定的 load：

```tsx
const load = useCallback(
  (signal: AbortSignal) => getArticle(postId, signal),
  [postId],
);
const { state, retry } = useRequest(load);
```

postId 不变时，普通状态更新引起的重新渲染仍得到同一个 load，Effect 不会因此重跑。postId 变化时才返回使用新 ID 的函数。当前最直接的用途是让依赖 load 的 Effect 不因普通重渲染不断重启；声明 postId 是该稳定回调的正确依赖。

这不是所有自定义请求 Hook 对匿名函数的一概限制；结论来自本项目 Hook 把传入函数纳入 Effect 依赖且在 Effect 内设置新状态的实现。

练习记录：学习者已在本地尝试直接传匿名函数；尚未报告实际运行结果。分析结论如上，未代为修改业务实现。

### 补充：创建函数与调用 load 是两件事

日期：2026-12-01。学习者反馈：“不明白，这个函数是在 load() 时才调用的。”

已确认学习者的这部分判断正确：`getArticle` 确实在调用 load 时才执行，传入箭头函数并不立刻发请求。尚未理解的关键是函数对象在何时创建，以及重渲染如何让这个对象改变。

将直接传函数的写法展开，仅用于说明：

```tsx
const fn = (signal: AbortSignal) => getArticle(postId, signal);
const { state, retry } = useRequest(fn);
```

第一行执行时，创建一个函数对象并保存为 fn，函数体尚未执行，没有调用 getArticle。第二行把这个对象作为参数传给 useRequest，其内部形参名称是 load；Effect 中执行 load(signal) 时，才真正调用它并请求文章。

“重新渲染”在这里表示 React 再次执行 ArticleDetailScreen 函数。于是第一行再次执行，创建新的函数对象，即使 postId 与函数体文字都相同。React 比较 Effect 依赖时比较的是函数对象是否相同，不需要调用函数来做这个比较。

```text
第一次执行页面：创建函数 A → 传入 useRequest
Effect 执行：调用 A → 发请求，同时更新状态
状态更新使页面再次执行：创建函数 B → 传入 useRequest
React 比较依赖：B 与 A 是不同对象 → 需要重新执行 Effect
新 Effect 执行：调用 B → 再发请求、更新状态……
```

因此顺序是“新函数被创建 → Effect 的依赖变化 → Effect 再调用新函数”；创建时没有执行函数体。useCallback 在依赖未变时返回上次保留的函数，使交给 useRequest 的仍是 A，阻断这条因函数身份变化而重启 Effect 的链路。

本次只补充这一个概念，未修改业务代码。

学习者后续反馈：“哦，因为每次在创建不同的函数？”已正确抓住直接传箭头函数时，每次重新渲染会产生新函数对象、导致 Effect 中 load 依赖变化的关键。此前“函数身份变化机制待理解”的状态更新为“已表达正确理解”；不据此推定其他待反馈题目已经掌握。

进一步确认：useCallback 在依赖未变时返回之前缓存的函数引用，交给 useRequest 的函数身份保持稳定。传入 useCallback 的箭头函数表达式仍会求值，因此应理解为稳定返回的函数引用，而不是所有函数对象的创建都被阻止。

### 补充：除了 useCallback，还能怎样处理请求函数依赖

日期：2026-12-01。学习者理解：“useCallback 返回的值每次渲染时都相同，所以正确”，并询问其他解决办法。

已补充条件：在依赖 postId 没变时，正常重渲染会返回同一个缓存函数；postId 变化时返回新函数。因此不能省略“依赖没变”的前提。用户已正确把函数引用稳定与避免重复执行 Effect 联系起来，其他替代方案尚待反馈。

本次核对实际文件：页面仍定义了依赖 `[postId]` 的 load，但调用处使用普通 fn，并有打印 fn 字符串的日志。本次没有修改业务或运行循环请求版本。

#### 方案 1：useMemo 返回一个函数，可替换当前缓存写法

说明示例，需从 React 引入 useMemo：

```tsx
const load = useMemo(
  () => (signal: AbortSignal) => getArticle(postId, signal),
  [postId],
);
const { state, retry } = useRequest(load);
```

useMemo 缓存计算结果；本例计算结果恰好是一个函数。外层 `() => ...` 用来生成结果，内层 `(signal) => ...` 才是请求函数。生成结果时只是返回内层函数，调用内层函数时才请求文章。postId 不变时返回之前缓存的结果，也就得到稳定的函数引用。

可以把 `useCallback(fn, deps)` 与 `useMemo(() => fn, deps)` 理解为具有相同的函数引用缓存效果。本次核对本地渲染器的 mount/updateCallback、mount/updateMemo 实现，确认二者均在依赖不变时返回缓存值，而 useMemo 在需要重新计算时会调用传入的计算函数。

当前场景直接缓存函数，useCallback 表达更直接；useMemo 是可以工作的替代写法。

#### 方案 2：让 Effect 直接依赖文章 ID，调整请求逻辑组织方式

把获取单篇文章的逻辑放到详情页的 Effect，或封装成专用 `useArticle(postId)`。Effect 内直接调用模块中引入的 getArticle，依赖 postId 与重试计数 attempt，不再把页面每次创建的包装函数作为 Effect 依赖。

只说明依赖结构，省略已有的加载、成功和失败状态处理：

```tsx
useEffect(() => {
  const controller = new AbortController();
  const promise = getArticle(postId, controller.signal);
  // 在这里接入现有请求结果处理逻辑。
  return () => controller.abort();
}, [postId, attempt]);
```

此处 getArticle 是模块中引入的稳定函数。只更新请求状态时 postId 和 attempt 不变，Effect 就不会重启；重试时 attempt 改变，再发起请求。

这需要调整当前通用 useRequest 的使用方式或另做专用 Hook，不能只替换调用行就完成。该片段仅展示机制，不能作为完整请求实现，业务代码未作此改造。

注意：直接删除现有 Effect 的 load 依赖并换成 `[]`，会导致 attempt 改变时无法触发重试，也可能继续使用旧参数；没有作为替代方案。

本次比较只讲这两种方式，尚未扩展其他请求 Hook 设计或 useRef 管理回调。学习者对替代方案的理解与练习结论待反馈。

## 第 9 课：RequestFeedback 怎样复用加载、空和错误提示

日期：2026-12-01。状态：已讲解，理解与练习结论待反馈。学习者要求继续下一课；此前未回答的思考题继续保留待反馈。

对应源文件：`src/components/RequestFeedback.tsx`、`src/screens/ArticleListScreen.tsx`；重试链路衔接已讲解的 `src/hooks/useRequest.ts`。

本课问题：为什么同一个组件可以在不同地方分别显示加载提示、空列表提示和带重试按钮的错误提示？

### 1. 页面通过 props 告诉组件显示什么

props 是从外部传给组件的属性，既可以是数据，也可以是函数。RequestFeedback 的三个主要属性是：

| 属性 | 用途 |
| --- | --- |
| loading | 是否显示加载动画和固定的加载文字 |
| message | 非加载状态下显示的提示文字 |
| onRetry | 可选的重试回调；传入时才显示重试按钮 |

组件本身没有调用 fetch，也不判断接口状态码；页面根据请求状态选择如何使用它。

### 2. 三种实际调用方式

加载时，列表页提前返回：

```tsx
return <RequestFeedback loading />;
```

JSX 中只写属性名 loading，等价于 `loading={true}`。组件显示 ActivityIndicator（加载动画）和“正在加载文章…”，不显示重试按钮。

请求失败时，列表页提前返回：

```tsx
return <RequestFeedback message={state.message} onRetry={retry} />;
```

组件显示收到的错误文字，并因收到 onRetry 函数而显示重试按钮。

成功返回空数组时，页面已进入 FlatList：

```tsx
ListEmptyComponent={<RequestFeedback message="暂无文章" />}
```

ListEmptyComponent 指定列表没有数据项时显示的内容。本项目成功但数组长度为零，会显示“暂无文章”；没有传 onRetry，所以没有重试按钮。成功但为空与请求失败是两种情况。

### 3. 组件内部根据条件选择界面

实际文字选择代码：

```tsx
{loading ? '正在加载文章…' : message}
```

这叫三元表达式，`条件 ? 成立时的值 : 不成立时的值`。loading 为真时显示固定文字，否则显示传入的 message。加载动画同样由 loading 控制。

按钮外层的实际条件是 `onRetry ? (...) : null`：有回调才返回按钮，null 表示此处不显示内容。按钮上的实际事件绑定是：

```tsx
onPress={onRetry}
```

这里把函数交给按钮，用户按下时才执行。页面此前传入 `onRetry={retry}`，因此点击后执行的是 useRequest 返回的 retry。

```text
错误页面传入 retry
  → RequestFeedback 将其交给按钮 onPress
  → 用户点击重试
  → retry 更新 attempt
  → 请求 Effect 重跑
  → 页面显示加载提示，然后显示成功内容或新的错误
```

页面管理“当前是什么请求状态”，提示组件根据收到的属性管理“画出什么提示”。这样的拆分使文章列表和文章详情能复用同一套提示界面。本课尚未细讲 Props 联合类型中的 never 与可选属性语法。

### 学习者疑问与理解

- 本课具体疑问：待反馈。
- 学习者自己的理解：待反馈。

### 本课思考题

请求成功返回空数组 `[]` 时，页面会显示什么提示？按当前代码会不会显示“重试”按钮？为什么？只需回答，不需要改代码。

- 学习者回答：待反馈。
- 练习结论：待反馈后记录。

## 第 10 课：测试怎样模拟失败、点击重试并验证恢复

日期：2026-12-01。状态：已讲解，理解与练习结论待反馈。学习者要求继续下一课；此前未回答的思考题继续保留待反馈。

对应源文件：`__tests__/App.test.tsx` 中“列表请求失败后可重试并显示数据”用例及 openArticles、response 辅助函数。配置可对照 `jest.config.js`、`jest.setup.js` 与 `package.json` 的 test 脚本。

本课只拆一条交互测试：控制网络结果 → 打开列表 → 检查错误提示 → 点击重试 → 检查文章与请求次数。

### 1. 测试环境与模拟接口结果

Jest 是执行测试和判断通过/失败的工具；React Native Testing Library 提供在测试中渲染组件、查找元素、触发事件的方法。测试在组件测试环境中进行，没有启动手机模拟器。

beforeEach 中的 `jest.spyOn(globalThis, 'fetch')` 创建 fetchMock，随后本用例指定两次调用的行为：

```tsx
fetchMock
  .mockRejectedValueOnce(new Error('Network request failed'))
  .mockResolvedValueOnce(response(articles));
```

mock（模拟）在这里表示让测试控制 fetch 的行为。第一次返回失败的 Promise，第二次返回成功的 Promise。`Once` 表示该设置用于一次调用，按登记顺序消耗。本用例这两次调用不访问真实接口。

articles 是测试文件中定义的两篇示例文章。response 是文件里的辅助函数，构造包含 ok、status、json 方法的模拟响应对象，使业务请求代码可以照常判断 HTTP 状态、调用 json 读取数据。

### 2. 打开列表并检查失败提示

```tsx
await openArticles();
expect(
  screen.getByText('网络请求失败，请检查网络连接后重试。'),
).toBeVisible();
```

openArticles 内部先 `render(<App />)` 构建测试用组件树，再通过 `fireEvent.press(...)` 点击“文章列表”入口。第一次请求按前面的设置失败，业务代码将错误转换成中文提示，页面显示 RequestFeedback。

expect 是断言，即把“应该看到的结果”写成可执行检查；getByText 查找指定文字，toBeVisible 检查对应元素在测试树中可见。找不到文字或不可见时，用例失败。

### 3. 模拟点击重试

```tsx
await act(async () =>
  fireEvent.press(screen.getByRole('button', { name: '重试' })),
);
```

getByRole 按元素角色与可访问名称查找按钮；fireEvent.press 触发按压事件。act 用于让测试处理本次交互引起的 React 更新，异步 act 配合 await，使后续断言在这一轮相关更新处理后执行。

这会走实际的按钮回调链：onRetry → retry → attempt 更新 → Effect 再次请求。第二次 fetch 按设置成功返回文章。

### 4. 验证恢复结果与请求次数

```tsx
expect(screen.getByText('共 2 篇文章')).toBeVisible();
expect(fetchMock).toHaveBeenCalledTimes(2);
```

第一个断言验证重试后已经展示列表；第二个验证共调用 fetch 两次，即最初失败一次加上重试一次。这里的调用次数与文章数量是不同概念。

### 本次实际运行

从 RNAwesomeProject 目录执行了已有用例，没有修改测试或业务代码：

```sh
npm test -- --runInBand --watch=false --watchman=false -t '列表请求失败后可重试并显示数据'
```

结果：测试套件通过，目标用例 1 条通过，其余 5 条因名称筛选未执行。这次结果仅说明所选列表重试路径通过，不据此断言整套测试或当前详情页实验改动已经验证通过。

### 学习者疑问与理解

- 本课具体疑问：待反馈。
- 学习者自己的理解：待反馈。

### 本课思考题

为什么最后期望 fetch 调用次数是 2，而不是 1？这个 2 与页面上的“共 2 篇文章”是同一个意思吗？只需回答，不需要改代码。

- 学习者回答：待反馈。
- 练习结论：待反馈后记录。

## 拓展：React Native 如何远程加载 Bundle

日期：2026-12-01。学习者提问：“RN 如何实现远程加载 bundle？”状态：已讲解原理与本项目入口，理解待反馈；没有实现远程更新。

Bundle 可以先理解为 JS/TSX 等代码经过编译、打包后，供 RN 运行时执行的代码产物；图片等资源也需要随更新方案安排。不能把前面 fetch 文章 JSON 的过程，直接当成加载并执行应用代码的过程。

### 1. 开发时，Metro 已经提供远程 Bundle

本项目 `ios/RNAwesomeProject/SceneDelegate.swift` 的实际入口：

```swift
override func bundleURL() -> URL? {
  #if DEBUG
  RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
  #else
  Bundle.main.url(forResource: "main", withExtension: "jsbundle")
  #endif
}
```

开发分支指向 Metro，正式版分支返回安装包内的 main.jsbundle。bundleURL 告诉原生 RN 初始化流程从哪里取得要执行的代码。此配置模式也与 [RN 官方集成文档](https://reactnative.dev/docs/integration-with-existing-apps) 一致。

Android 的项目入口是 `android/app/src/main/java/com/rnawesomeproject/MainApplication.kt`，当前使用 getDefaultReactHost，没有自定义更新路径。开发加载走 Metro，正式版默认从包内 assets 加载。

### 2. 正式版远程更新通常采用下载到本地、再加载

```text
发布适配目标平台及原生运行环境的 Bundle 与资源
  → App 查询更新信息
  → 下载文件，核验来源、完整性与兼容性
  → 完整保存后，登记可用的新版本
  → 下次 RN 启动时选择新 Bundle
  → 加载失败时按更新策略回退到已知可用版本或包内版本
```

这是远程更新/OTA（Over The Air，通过网络下发更新）的基本结构。下载与使更新生效是两个步骤；下载完一个文件，不会自动替换当前正在运行的代码。先采用下次冷启动生效的策略，更容易理解加载时机。

查询更新、下载与校验可由原生代码或更新 SDK 管理；让 RN 选择并加载哪个 Bundle，需要连接到原生初始化入口。当前项目没有更新服务器、下载与校验、资源管理或回退逻辑。

### 3. 本项目的加载路径可以从哪里接入

已核对本地 `node_modules/react-native/ReactAndroid/src/main/java/com/facebook/react/defaults/DefaultReactHost.kt`：getDefaultReactHost 提供可空参数 jsBundleFilePath，非空时会创建文件 BundleLoader，空时回到默认 asset 路径。初始化配置示意如下，localBundlePath 代表事先选出的已下载并校验过的文件绝对路径，无更新时为 null：

```kotlin
getDefaultReactHost(
  context = applicationContext,
  packageList = PackageList(this).packages,
  jsBundleFilePath = localBundlePath,
)
```

这里传入的是本地文件路径，不能把下载 URL 当文件路径填进去。这个片段只展示接入点，不包含更新系统的完整实现。DefaultReactHost 还会缓存已创建的 Host，因此改变一个路径变量不等于立即替换运行中的代码；本课采用下次初始化时选包的思路。

iOS 对应修改 bundleURL 的正式版选包逻辑：有可用更新时返回下载文件的本地 URL，否则仍返回包内 main.jsbundle 的 URL。仅改返回路径同样不包含下载、校验、失败回退等功能。

### 4. 更新的边界与现有方案

新 Bundle 必须与已安装 App 的原生代码兼容。修改 JS 页面逻辑可通过兼容的代码更新交付；如果新增 Bundle 依赖原包没有的原生模块，就要先发布含该模块的新原生安装包。参见 [Expo 关于运行时兼容性的说明](https://docs.expo.dev/eas-update/runtime-versions/)。

现有更新基础设施的一个例子是 expo-updates，可接入已有 RN 原生工程；官方提供 [已有 React Native 项目的安装说明](https://docs.expo.dev/bare/installing-updates/)。这不是本项目已经安装的依赖，也没有在本次学习中接入；具体版本兼容与配置需要另行核对。[Expo 更新工作机制](https://docs.expo.dev/eas-update/how-it-works/) 可作为下载、缓存、资源和启动选包流程的参考。

### 学习者疑问与练习

- 当前疑问：如何远程加载 Bundle；已讲基础原理与实际加载入口。
- 学习者理解与练习结论：待反馈。
- 思考题：Bundle 文件已经下载完成，为什么当前界面不会自动变成新版本？

## 拓展：代码改动后怎样重新打包生成 Bundle

日期：2026-12-01。学习者提问：“例如我 RN 代码改动后，如何重新打包生成 jsbundle？”状态：已讲解并在本项目实际完成两个平台的打包，理解待反馈。

已核对项目本地 `react-native bundle --help`，命令及参数受当前 CLI 支持。入口使用 index.js，它会引用 App，再继续打包页面及依赖。每次保存代码后重新执行打包命令，就会按当前磁盘上的代码重新生成相同输出路径的文件。

### 可复现的命令

在项目目录中先建立产物目录：

```sh
cd /Users/client/StudioProjects/growup-2026/RNAwesomeProject
mkdir -p build/bundles/android build/bundles/ios
```

Android：

```sh
npx react-native bundle \
  --platform android \
  --dev false \
  --entry-file index.js \
  --bundle-output build/bundles/android/index.android.bundle \
  --assets-dest build/bundles/android \
  --sourcemap-output build/bundles/android/index.android.bundle.map \
  --max-workers 2
```

iOS：

```sh
npx react-native bundle \
  --platform ios \
  --dev false \
  --entry-file index.js \
  --bundle-output build/bundles/ios/main.jsbundle \
  --assets-dest build/bundles/ios \
  --sourcemap-output build/bundles/ios/main.jsbundle.map \
  --max-workers 2
```

本次实际执行的是上述 CLI 对应的本地二进制 `./node_modules/.bin/react-native`，参数一致。npx 在这个已安装依赖的项目中可调用本地命令。

### 参数与产物

| 参数 | 含义 |
| --- | --- |
| --platform | 目标平台，Android 与 iOS 分别生成 |
| --dev false | 关闭开发模式，默认压缩输出 |
| --entry-file | 打包的起点，本项目是 index.js |
| --bundle-output | 代码 Bundle 的输出路径与文件名 |
| --assets-dest | 输出引用的本地图片等资源 |
| --sourcemap-output | 输出 Source Map，用于将打包后的代码位置映射回源代码，方便排错 |
| --max-workers 2 | 限制转换任务并发数；不是 Bundle 内容或平台的要求 |

这是一条离线打包命令，不要求先运行 npm start。需要同时保留相应平台的代码与资源；具体远程更新 SDK 可能有自己的资源组织与打包协议。

### 本次实际结果

- Android Bundle：`build/bundles/android/index.android.bundle`，1,185,015 字节。
- iOS Bundle：`build/bundles/ios/main.jsbundle`，1,185,611 字节。
- 两个平台均生成了 `.map` 和资源文件；Bundle 非空，Source Map 能解析为 version 3 的映射数据。
- build/ 已被当前 .gitignore 忽略，本次没有修改业务实现、原生配置或 package.json。
- 打包成功只验证代码能被打包，不表示页面交互或现有学习实验的行为已验证正确。没有加载新 Bundle 或发布更新。

### JavaScript Bundle 与 Hermes 字节码

本次产物经文件检查为压缩后的 JavaScript 文本。项目 Android 的 hermesEnabled 为 true；普通 `react-native bundle` 不会自动完成 Hermes 字节码编译。已核对本地 Android Gradle 任务及 iOS react-native-xcode.sh：原生 Release 构建在适用的 Hermes 流程中还会调用 hermesc 编译。

本课先完成“生成 JS Bundle”这一步；如果要生成供正式远程更新使用的完整产物，应按选定更新方案继续处理字节码（如需要）、平台资源、版本兼容与更新元数据。`.jsbundle` 或 `.bundle` 是文件名约定，不能仅凭后缀断定内容已经是 Hermes 字节码。

参考：[RN 官方 CLI Bundle 参数](https://github.com/react/react-native/blob/main/packages/community-cli-plugin/README.md)、[RN 官方 iOS 构建脚本](https://github.com/react/react-native/blob/main/packages/react-native/scripts/react-native-xcode.sh)。

学习者疑问、理解和练习结论：待反馈。思考题：页面写在 App.tsx 和 src 下，为什么打包入口仍然使用 index.js？

### 补充：.bundle 文件是否包含图片等资源

日期：2026-12-01。学习者追问：“这个 .bundle 包含了资源文件吗？”状态：已解释当前打包产物的组织，理解待反馈。

按本次标准 Metro 打包方式，.bundle/.jsbundle 文件主要包含 JavaScript 代码和本地资源的引用、注册信息等，不把普通 PNG 图片文件的二进制内容统统嵌进代码文件。Bundle 文件也不是一个内含全部资源的 ZIP 包。

`--bundle-output` 指定代码文件，`--assets-dest` 指定资源文件输出目录。已实际检查产物：

- Android 资源位于 `build/bundles/android/drawable-mdpi/`、`drawable-xhdpi/` 等目录，例如导航库的 backicon.png 对应资源。
- iOS 资源位于 `build/bundles/ios/assets/` 下，例如 `assets/node_modules/@react-navigation/elements/lib/module/assets/back-icon.png`。
- `.map` 是 Source Map，供排错使用，不是图片，也不是 App 运行所必须加载的文件。

代码引用的本地资源与网络资源要区分：`require('./xxx.png')` 这类本地静态资源通常由打包工具输出到资源目录；OriginalAppScreen 中 `source={{ uri: imageUri }}` 指向的远程图片不会被本次打包命令自动下载为本地图片，运行时仍通过网络地址加载。

用于远程更新时，需要使新版本依赖的本地资源同时可用。新增或修改的资源应配套下发，按加载方案保留目录结构或交由更新 SDK 管理映射；不能假定只传一个 Bundle 文件就携带了所有新图片。本次只解释和更新笔记，没有重新打包或发布。

学习者自己的理解与练习结论：待反馈。

## 拓展：RN 怎样实现类似 CustomScrollView 的多段列表

日期：2026-12-02。学习者提问：“RN 中，如何实现多段列表，类似 Flutter 里的 CustomScrollView？”状态：已讲解组件选择与分组示例，理解待反馈；没有改业务页面。

Flutter 的 CustomScrollView 可以组合 SliverList、SliverGrid、SliverToBoxAdapter 等，让列表、网格和其他内容共享滚动区域。RN 核心组件没有完全一一对应的任意 Sliver 组合接口，应按内容结构选择列表组织方式，而不是把 SectionList 理解为全部 Sliver 能力的直接替代。

### 1. 组件选择

| 内容结构 | RN 实现方向 |
| --- | --- |
| 顶部横幅、统计等内容 + 一段长列表 | FlatList 的 ListHeaderComponent；底部内容可放 ListFooterComponent |
| 多组数据，各有分组标题 | SectionList |
| 横幅、文章、广告、网格行等多种内容混排 | 统一的 FlatList 数据源，按 item.type 返回不同组件 |
| 内容少且没有长列表 | ScrollView 直接组合普通组件，但会一次渲染其子内容 |

当前 `ArticleListScreen.tsx` 已用 ListHeaderComponent 把“共 N 篇文章”和提示文字放在列表顶部，与文章列表共用一次滚动。若扩展为顶部横幅加文章列表，可以沿用这个入口。

### 2. SectionList 示例

下面是静态数据示意，未写入项目：

```tsx
const sections = [
  { key: 'latest', title: '最新文章', data: [{ id: 7, title: '文章 A' }] },
  { key: 'recommended', title: '推荐文章', data: [{ id: 42, title: '文章 B' }] },
];

<SectionList
  sections={sections}
  keyExtractor={item => String(item.id)}
  ListHeaderComponent={<Text>顶部横幅 / 统计区域</Text>}
  renderSectionHeader={({ section }) => (
    <Text style={{ padding: 12, backgroundColor: '#fff' }}>{section.title}</Text>
  )}
  renderItem={({ item }) => <Text style={{ padding: 16 }}>{item.title}</Text>}
  stickySectionHeadersEnabled
/>
```

需从 react-native 引入 SectionList、Text。sections 的每项是一组，data 是该组的条目数组；ListHeaderComponent 是整张列表的头部；renderSectionHeader 画每组标题；renderItem 画每项内容；stickySectionHeadersEnabled 为 true 时让组标题滚到顶部后吸顶。这些内容处于同一个滚动容器中，并保持列表的窗口化渲染机制。该示例未补充实际页面的安全区域、导航与请求逻辑，不是替换现有页面的完整实现。

### 3. 多种布局一起滚动时的区别

SectionList 的重点是分组，不等于 Flutter 全部 Sliver 布局机制。如果需求是 SliverList 与 SliverGrid 混排，可以将不同内容组织为带 type 的列表项，交给同一个 FlatList 渲染；网格部分可按“每行一个列表项”组织。虚拟化粒度是列表项，不能把成百上千个子项都塞进一个大 View 后仍期望逐子项虚拟化。

复杂的可折叠标题栏需要另外实现滚动联动；SectionList 的组标题吸顶不等同于 SliverAppBar 的全部能力。本次未展开这部分实现。

避免为了拼接长列表而直接使用同方向 ScrollView 包多段 FlatList。已核对本地 VirtualizedList 源码，其对此类嵌套会提示可能破坏窗口化与其他功能；优先把纵向内容交给一个主列表统一组织。

参考：[RN SectionList](https://reactnative.dev/docs/sectionlist)、[RN FlatList](https://reactnative.dev/docs/flatlist)、[RN ScrollView](https://reactnative.dev/docs/scrollview)、[Flutter CustomScrollView](https://api.flutter.dev/flutter/widgets/CustomScrollView-class.html)。

### 学习者疑问与练习

- 本课具体疑问：如何实现多段列表与统一滚动；已给出选择依据和 SectionList 示例。
- 学习者理解与练习结论：待反馈。
- 思考题：如果要显示“页面横幅 + 最新文章组 + 推荐文章组”，横幅应该放 ListHeaderComponent 还是每组的 renderSectionHeader？

## 拓展：如何在 RN 页面中使用原生 View

日期：2026-12-02。学习者提问：“如何引用原生的 View？”本次按将已有 Android View/iOS UIView 嵌入 RN 页面讲解。状态：已讲原理与最小声明示意，理解待反馈；没有新增原生组件或改业务实现。

### 1. 先核对项目架构

本项目依赖 React Native 0.88.1，`android/gradle.properties` 中 newArchEnabled=true。按当前架构，新建原生界面组件采用 Fabric Native Component。Fabric 是 RN 新架构的渲染系统，原生组件负责将平台原生控件呈现在 RN 的组件树中。

基本连接关系：

```text
JSX 使用 NativeLabel 并传 text
  → TS 规格声明与 Codegen 生成的连接代码
  → 平台端创建 View，并接收属性更新
  → Android TextView / iOS UILabel 等真实原生界面
```

原生组件用于界面；如果只需要调用没有界面的原生能力，属于 Native Module/TurboModule 的用途，本课不展开。

### 2. TS 声明组件的属性和名称

假设新增规格文件 `specs/NativeLabelNativeComponent.ts`，只是说明示例，文件未创建：

```tsx
import type { ViewProps } from 'react-native';
import { codegenNativeComponent } from 'react-native';

export interface NativeProps extends ViewProps {
  text?: string;
}

export default codegenNativeComponent<NativeProps>('NativeLabel');
```

ViewProps 表示继承普通 View 的属性，例如 style；text 是给原生 View 的自定义属性；NativeLabel 是与平台原生组件注册对应的名字。规格文件需要符合 NativeComponent.ts/js 后缀约定，供 Codegen 识别。

Codegen 是代码生成工具，根据这个规格生成两端接口、委托及其他连接代码；它不会自动实现真实的原生控件或业务逻辑。已核对本地 RN 根导出包含 codegenNativeComponent，示例引入方式适用于当前项目。

### 3. Android 端创建原生 View 并更新属性

通常需要实现 ViewManager，负责创建控件，并将 RN 属性变化应用到控件。下面只展示管理器中的核心方法，省略类声明、生成接口/委托的接线、导入和注册，不是完整可直接粘贴的类：

```kotlin
override fun createViewInstance(context: ThemedReactContext): TextView {
  return TextView(context)
}

override fun setText(view: TextView, value: String?) {
  view.text = value
}
```

如果已有自定义 View，就在创建步骤返回该 View 或包住它的容器。管理器实现 Codegen 生成的接口，并使用生成的委托处理属性；注册名称应与 NativeLabel 对应。

完整 Android 接入还包括：在 package.json 配置 codegenConfig；运行 Codegen；实现并登记 ViewManager；由 ReactPackage 提供管理器，并在应用中注册本地 package。本项目 `MainApplication.kt` 的 PackageList(this).packages.apply 块就是本地 package 的手动注册入口之一。

iOS 对应实现 Fabric 原生组件，通常由 RCTViewComponentView 承载已有 UIView，应用属性更新，并配置组件提供者注册映射；具体平台代码需要分别实现。

### 4. 注册并构建后，RN 像使用普通组件一样引用

以下是后续接入完成后的使用示意，当前项目尚无这个导出文件：

```tsx
import NativeLabel from './specs/NativeLabelNativeComponent';

<NativeLabel text="来自 RN 的文字" style={{ width: 240, height: 60 }} />
```

text 更新会传给原生实现，由它更新控件；style 用于 RN 布局。新增原生实现、注册与生成代码需要重新构建原生安装包，单独生成或下发 JS Bundle 不能把新的 Kotlin/Objective-C++ 等原生代码装入旧包。

旧资料常见 requireNativeComponent，本次按当前新架构讲 codegenNativeComponent 及原生配套接入，没有把旧架构教程当作本项目直接接入步骤。

参考：[RN 原生组件概览](https://reactnative.dev/docs/fabric-native-components-introduction)、[Android 接入](https://reactnative.dev/docs/fabric-native-components-android)、[iOS 接入](https://reactnative.dev/docs/fabric-native-components-ios)。

学习者理解与练习结论：待反馈。思考题：仅新增 TS 规格文件，就能让 RN 显示一个此前安装包里不存在的原生 View 吗？还缺哪些部分？

## 拓展：顶部导航栏如何增加按钮

日期：2026-12-02。学习者提问：“App 导航栏如何增加按钮？”本次按当前项目顶部 Native Stack 标题栏讲解。状态：已给出配置示例，理解待反馈；没有实际加入按钮。

对应源文件：`src/navigation/RootNavigator.tsx`、`src/screens/ArticleListScreen.tsx`。顶部栏由 React Navigation 管理，按钮放在 headerRight（右侧）或 headerLeft（左侧）选项中。

### 1. 不依赖页面局部状态的操作：在路由配置中设置

例如主页右侧增加“文章”按钮，点击进入当前已存在的文章列表路由。以下是替换 Home Screen 配置的说明示例，并需在 RootNavigator.tsx 从 react-native 引入 Button：

```tsx
<Stack.Screen
  name="Home"
  component={HomeScreen}
  options={({ navigation }) => ({
    title: '主页',
    headerRight: () => (
      <Button
        title="文章"
        onPress={() => navigation.navigate('ArticleList')}
      />
    ),
  })}
/>
```

options 可以是对象，也可以是接收 navigation、route 等信息并返回配置对象的函数。headerRight 是返回按钮界面的函数；onPress 是用户点击时执行的函数，两个调用时机不同。

### 2. 调用页面里的函数：在页面中更新导航选项

如果文章列表右上角需要“刷新”按钮，调用 useRequest 返回的 retry，这个 retry 是页面中的局部值，适合在页面通过 navigation.setOptions 设置按钮。

需引入 React 的 useLayoutEffect 和 RN 的 Button。下面代码放在 ArticleListScreen 中 `const { state, retry } = useRequest(getArticles)` 后面、全部条件 return 之前：

```tsx
useLayoutEffect(() => {
  navigation.setOptions({
    headerRight: () => (
      <Button
        title="刷新"
        onPress={retry}
        disabled={state.status === 'loading'}
      />
    ),
  });
}, [navigation, retry, state.status]);
```

setOptions 更新当前页面的导航配置。useLayoutEffect 与 useEffect 类似，是用于同步界面相关更新的 Hook；此处用于减少页面与导航栏配置更新之间的延迟。它必须放在条件 return 前，保证每次渲染的 Hook 调用顺序一致。

依赖包含 navigation、retry、state.status，保证使用当前重试函数与加载状态。加载中禁用按钮，其余状态点击后执行 retry，沿用此前讲过的 attempt 与请求 Effect 链路。

### 3. 同侧多个按钮

headerRight 可以返回横向排列的 View，其中放多个 Button、Pressable 或图标按钮。这里只讲配置位置和页面回调绑定，没有展开图标库或样式实现。

参考：[React Navigation Header buttons](https://reactnavigation.org/docs/header-buttons/)、[Native Stack headerRight](https://reactnavigation.org/docs/native-stack-navigator/#headerright)、[navigation.setOptions](https://reactnavigation.org/docs/navigation-object/#setoptions)。已结合本地安装的 Native Stack 页面结构核对示例。

学习者理解与练习结论：待反馈。思考题：文章列表右上角的“刷新”按钮，需要调用页面里的 retry，适合在 RootNavigator 固定配置，还是在页面中用 setOptions 配置？为什么？

## 后续记录约定

每次只新增当前讲过的重点及对应源文件；学习者提出的疑问、自己的解释和练习结果收到后再如实补充。课程结束时统一整理复习内容。
