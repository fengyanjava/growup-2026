import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:get/get.dart';
import 'package:flutter_getx_example/app.dart';
import 'package:flutter_getx_example/counter/counter_controller.dart';

void main() {
  tearDown(() => Get.reset());

  Future<void> openCounter(WidgetTester tester) async {
    await tester.pumpWidget(const GetxExampleApp());
    await tester.tap(find.byKey(const ValueKey('open-counter')));
    await tester.pumpAndSettle();
  }

  Future<void> tap(WidgetTester tester, String key) async {
    final button = find.byKey(ValueKey(key));
    await tester.ensureVisible(button);
    await tester.tap(button);
    await tester.pump();
  }

  String value(WidgetTester tester, String key) {
    return tester.widget<Text>(find.byKey(ValueKey(key))).data!;
  }

  testWidgets('Obx 自动更新计数和派生值，GetBuilder 单独更新普通状态', (tester) async {
    await openCounter(tester);
    expect(value(tester, 'reactive-value'), '0 · 偶数');
    expect(value(tester, 'manual-value'), '0');

    await tap(tester, 'reactive-increment');
    expect(value(tester, 'reactive-value'), '1 · 奇数');
    expect(value(tester, 'manual-value'), '0');

    await tap(tester, 'manual-decrement');
    expect(value(tester, 'manual-value'), '-1');
    expect(value(tester, 'reactive-value'), '1 · 奇数');
    await tap(tester, 'manual-increment');
    expect(value(tester, 'manual-value'), '0');

    await tap(tester, 'reactive-decrement');
    await tap(tester, 'reactive-decrement');
    expect(value(tester, 'reactive-value'), '-1 · 奇数');
    await tap(tester, 'reactive-reset');
    expect(value(tester, 'reactive-value'), '0 · 偶数');

    await tap(tester, 'manual-increment');
    await tap(tester, 'manual-reset');
    expect(value(tester, 'manual-value'), '0');
    expect(tester.takeException(), isNull);
  });

  testWidgets('返回后释放 Controller，再进入创建新实例并重置状态', (tester) async {
    await openCounter(tester);
    final previous = Get.find<CounterController>();
    await tap(tester, 'reactive-increment');
    await tap(tester, 'manual-increment');

    await tester.pageBack();
    await tester.pumpAndSettle();
    expect(Get.isRegistered<CounterController>(), isFalse);
    expect(previous.isClosed, isTrue);

    await tester.tap(find.byKey(const ValueKey('open-counter')));
    await tester.pumpAndSettle();
    expect(identical(Get.find<CounterController>(), previous), isFalse);
    expect(value(tester, 'reactive-value'), '0 · 偶数');
    expect(value(tester, 'manual-value'), '0');
    expect(tester.takeException(), isNull);
  });
}
