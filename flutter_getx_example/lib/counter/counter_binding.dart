import 'package:get/get.dart';

import 'counter_controller.dart';

class CounterBinding extends Bindings {
  @override
  void dependencies() {
    // 绑定到 /counter 路由，首次 Get.find 时创建，退出路由后自动释放。
    Get.lazyPut<CounterController>(() => CounterController());
  }
}
