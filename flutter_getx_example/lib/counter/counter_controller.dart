import 'package:get/get.dart';

class CounterController extends GetxController {
  static const manualCounterId = 'manual-counter';

  // 响应式状态：修改 value 后，读取它的 Obx 自动更新。
  final reactiveCount = 0.obs;

  // getter 不保存重复状态，在 Obx 内读取时同样会收集 Rx 依赖。
  bool get isReactiveEven => reactiveCount.value.isEven;

  void changeReactive(int delta) {
    reactiveCount.value += delta;
  }

  void resetReactive() {
    reactiveCount.value = 0;
  }

  // 普通状态：修改后必须调用 update，GetBuilder 才会重建。
  int manualCount = 0;

  void changeManual(int delta) {
    manualCount += delta;
    update([manualCounterId]);
  }

  void resetManual() {
    manualCount = 0;
    update([manualCounterId]);
  }
}
