import 'package:flutter/material.dart';
import 'package:get/get.dart';

import 'counter/counter_binding.dart';
import 'counter/counter_page.dart';

class GetxExampleApp extends StatelessWidget {
  const GetxExampleApp({super.key});

  @override
  Widget build(BuildContext context) {
    return GetMaterialApp(
      title: 'GetX 状态管理示例',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
      ),
      initialRoute: '/',
      getPages: [
        GetPage(name: '/', page: () => const _HomePage()),
        GetPage(
          name: '/counter',
          page: () => const CounterPage(),
          binding: CounterBinding(),
        ),
      ],
    );
  }
}

class _HomePage extends StatelessWidget {
  const _HomePage();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('GetX 状态管理示例')),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Text('对比 Obx 与 GetBuilder 两种更新方式。'),
              const SizedBox(height: 12),
              const Text('返回首页会释放 Controller，再次进入从 0 开始。'),
              const SizedBox(height: 24),
              FilledButton(
                key: const ValueKey('open-counter'),
                onPressed: () => Get.toNamed<void>('/counter'),
                child: const Text('打开计数器示例'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
