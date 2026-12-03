import 'package:flutter/material.dart';
import 'package:get/get.dart';

import 'counter_controller.dart';

// GetView.controller 通过 Get.find 取得 Binding 注册的 Controller。
class CounterPage extends GetView<CounterController> {
  const CounterPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Obx 与 GetBuilder')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          const Text('两个计数器互相独立，分别点击按钮观察更新。'),
          const SizedBox(height: 16),
          _CounterCard(
            title: '响应式：Obx + .obs',
            description: '修改 Rx 的 value，自动通知读取它的 Obx。',
            value: Obx(
              () => Text(
                '${controller.reactiveCount.value} · '
                '${controller.isReactiveEven ? '偶数' : '奇数'}',
                key: const ValueKey('reactive-value'),
                style: Theme.of(context).textTheme.headlineMedium,
              ),
            ),
            onDecrement: () => controller.changeReactive(-1),
            onIncrement: () => controller.changeReactive(1),
            onReset: controller.resetReactive,
            buttonPrefix: 'reactive',
          ),
          const SizedBox(height: 16),
          _CounterCard(
            title: '手动通知：GetBuilder + update()',
            description: '修改普通 int，再用 update([id]) 通知对应区域。',
            value: GetBuilder<CounterController>(
              id: CounterController.manualCounterId,
              builder: (controller) => Text(
                '${controller.manualCount}',
                key: const ValueKey('manual-value'),
                style: Theme.of(context).textTheme.headlineMedium,
              ),
            ),
            onDecrement: () => controller.changeManual(-1),
            onIncrement: () => controller.changeManual(1),
            onReset: controller.resetManual,
            buttonPrefix: 'manual',
          ),
          const SizedBox(height: 16),
          const Text(
            'Binding 注册 → GetView 查找 Controller → 按钮修改状态 → 局部刷新。\n'
            '点击返回，再进入此页，观察两个计数器恢复为 0。',
          ),
        ],
      ),
    );
  }
}

class _CounterCard extends StatelessWidget {
  const _CounterCard({
    required this.title,
    required this.description,
    required this.value,
    required this.onDecrement,
    required this.onIncrement,
    required this.onReset,
    required this.buttonPrefix,
  });

  final String title;
  final String description;
  final Widget value;
  final VoidCallback onDecrement;
  final VoidCallback onIncrement;
  final VoidCallback onReset;
  final String buttonPrefix;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: Theme.of(context).textTheme.titleMedium),
            const SizedBox(height: 8),
            Text(description),
            const SizedBox(height: 16),
            value,
            const SizedBox(height: 12),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                OutlinedButton(
                  key: ValueKey('$buttonPrefix-decrement'),
                  onPressed: onDecrement,
                  child: const Text('−1'),
                ),
                FilledButton(
                  key: ValueKey('$buttonPrefix-increment'),
                  onPressed: onIncrement,
                  child: const Text('+1'),
                ),
                TextButton(
                  key: ValueKey('$buttonPrefix-reset'),
                  onPressed: onReset,
                  child: const Text('归零'),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
