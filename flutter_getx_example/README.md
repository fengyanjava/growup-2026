# GetX 状态管理示例

两个互相独立的计数器，对照演示 GetX 的响应式与手动通知两种状态管理方式。
均支持加一、减一和归零，响应式计数器还会显示奇偶性。无需代码生成。

## 运行

```sh
cd flutter_getx_example
flutter pub get
flutter run
# 也可以在浏览器运行
flutter run -d chrome
```

已生成 Android 和 Web 平台。使用与仓库其他 Flutter 示例一致的 Dart SDK 约束 `^3.13.0`。

## 目录

```text
lib/
  main.dart                         # 启动应用
  app.dart                          # GetMaterialApp、首页和路由
  counter/
    counter_binding.dart            # 按路由注册依赖
    counter_controller.dart         # 状态及修改状态的方法
    counter_page.dart               # GetView、Obx 与 GetBuilder
```

## 1. 响应式：.obs + Obx

Controller 使用 `.obs` 创建响应式变量，修改 `.value` 就会发送变更通知：

```dart
final reactiveCount = 0.obs;

void changeReactive(int delta) {
  reactiveCount.value += delta;
}
```

页面在 `Obx` 回调里读取变量，建立订阅：

```dart
Obx(() => Text('${controller.reactiveCount.value}'))
```

点击按钮 → Controller 修改 Rx → 订阅它的 Obx 重建。无需 `setState` 或 `update()`。
示例把 Obx 放在显示数值的小范围内。奇偶性通过 getter 计算，在 Obx 内读取 getter
同样会订阅其中访问的 Rx，不需要另存一份奇偶状态。

注意必须在 Obx 回调执行期间读取 Rx；先在外面取值再交给 Obx，不会建立相应订阅。

## 2. 手动通知：普通变量 + GetBuilder

```dart
int manualCount = 0;

void changeManual(int delta) {
  manualCount += delta;
  update([manualCounterId]);
}
```

```dart
GetBuilder<CounterController>(
  id: CounterController.manualCounterId,
  builder: (controller) => Text('${controller.manualCount}'),
)
```

点击按钮 → 修改普通 int → `update([id])` → 对应 id 的 GetBuilder 重建。
只修改普通变量不会主动触发重建。本例 GetBuilder 配置了 id，需要用匹配的
`update([id])` 通知；在当前使用的 GetX 4.7.3 中，不传 id 的 `update()` 通知未配置 id
的 GetBuilder。示例在同一 Controller 中并列展示两种方式，两个计数值各自独立。

| 方式 | 状态 | 如何通知界面 |
| --- | --- | --- |
| Obx | Rx，例如 `0.obs` | 修改 `.value` 自动通知订阅者 |
| GetBuilder | 普通 Dart 字段 | 显式调用 `update()` 或 `update([id])` |

## 3. 两种状态管理的简单原理

两种方式本质上都是：**状态改变后，通知 Flutter 重新构建某一小块 UI。**
区别在于如何建立监听，以及谁负责发出通知。

### Obx：自动收集依赖、自动通知

以本例的 `Obx(() => Text('${controller.reactiveCount.value}'))` 为例：

1. Obx 执行回调，构建界面。
2. 回调读取 `reactiveCount.value` 时，GetX 记录“这个 Obx 用到了 reactiveCount”，建立订阅。
3. 以后修改 `reactiveCount.value`，响应式变量通知订阅它的 Obx，触发对应区域重建。

```text
Obx 读取 reactiveCount.value → 建立订阅
修改 reactiveCount.value → 通知 Obx → 重建对应 UI
```

因此，Rx 必须在 Obx 回调执行期间读取，它才能知道该监听谁。例如下面的写法
在 Obx 外面就读取了值，回调只拿到一个普通 int，无法建立响应式订阅：

```dart
final value = controller.reactiveCount.value;
// 错误示例：Obx 回调内没有读取 Rx，GetX 可能报使用不当的错误。
Obx(() => Text('$value'));
```

### GetBuilder：注册刷新回调、手动通知

以本例设置了 `manualCounterId` 的 GetBuilder 为例：

1. GetBuilder 向 Controller 注册一个刷新回调，归到指定的 id 下。
2. `manualCount` 是普通 int，修改它本身不会发出通知。
3. 调用 `update([manualCounterId])`，Controller 找到对应 id 的回调，通知 GetBuilder 重建。

```text
GetBuilder 向 Controller 注册刷新回调
修改 manualCount → 调用 update([id]) → 通知 GetBuilder → 重建对应 UI
```

可以这样记：**Obx 监听变量的变化，GetBuilder 等待 Controller 的刷新通知。**
两者最终都会把对应组件标记为需要重建，由 Flutter 在后续构建阶段执行；重建后的
布局与绘制仍由 Flutter 按需处理，不代表每次状态变化都会重建整个页面或重绘整个屏幕。

## 4. 依赖注入与生命周期

`/counter` 的 `GetPage` 配置 `CounterBinding`，其中调用：

```dart
Get.lazyPut<CounterController>(() => CounterController());
```

`CounterPage` 继承 `GetView<CounterController>`，其 `controller` 属性通过
`Get.find<CounterController>()` 取得已注册的实例，首次查找时才创建。
GetBuilder 也使用这个实例，没有再次传入 `init` 创建 Controller。

本例使用 GetMaterialApp 默认的 `SmartManagement.full`，未设置 `permanent` 或
`fenix`。从计数器页返回首页，路由关联的 Controller 被释放；再次进入时 Binding
重新注册依赖，两个计数器从 0 开始。测试同时验证旧实例关闭和新实例创建。
若以后添加 Timer、Worker 或 Stream 订阅，应在 Controller 的 `onClose()` 中释放。

GetX 状态管理本身也可以配合普通 MaterialApp 使用；本例采用 GetMaterialApp 是为了
一起展示 GetPage、Binding 与路由关联的依赖释放。当前无网络请求或持久化。

## 验证

```sh
flutter analyze
flutter test
flutter build web
```

测试覆盖两种更新方式、状态互不影响、奇偶派生值、负数、归零及退出后重新进入。

本次验证：`flutter analyze` 无问题，`flutter test` 两项通过。Web 构建未通过：本机
macOS 因代码签名无效拒绝加载 Flutter SDK 的 `dart2js_aot.dart.snapshot`，需要修复
SDK 环境后再验证；Android 构建尚未执行。

参考：[GetX 包文档](https://pub.dev/packages/get)、
[官方状态管理说明](https://github.com/jonataslaw/getx/blob/master/documentation/en_US/state_management.md)。
