# RNAwesomeProject Android Hermes ZIP

此 ZIP 使用当前 RNAwesomeProject 应用源码生成，入口为 `index.js`，注册组件名为 `RNAwesomeProject`。构建过程为 Metro 生成 Android JS Bundle 与资源，再由项目配套的 Hermes 编译器生成真实字节码，最后压缩。

## 产物

- `RNAwesomeProject-android-hermes-0.0.1.zip`：605,323 字节，约 591.1 KiB。
- `RNAwesomeProject-android-hermes-0.0.1.map`：合并 Metro 和 Hermes 映射后的 source map，供错误定位使用，未放入 ZIP。

ZIP 内部结构：

```text
business.android.jsbundle.hbc
manifest.json
drawable-mdpi/
drawable-xhdpi/
drawable-xxhdpi/
drawable-xxxhdpi/
raw/keep.xml
```

共 20 个文件：1 个 HBC、1 个清单、17 张图片，以及 Metro 生成的 `raw/keep.xml`。

## 版本

- 应用版本：0.0.1
- React Native：0.88.1
- Hermes 编译器：260318099.0.5，与项目的 React Native 依赖配套。
- HBC 字节码版本：99

## 重新生成

在 RNAwesomeProject 根目录执行：

```bash
npm run bundle:android:hermes
```

对应脚本为 `scripts/build-hermes-zip.cjs`，使用当前已安装的 npm 依赖，无需额外下载编译器。脚本支持 macOS 和 Linux，需要系统安装 `zip`、`unzip`。重新构建的中间产物位于 `build/hermes-zip-android/`，最终 ZIP 和 source map 位于 `outputs/`。iOS 构建使用 `npm run bundle:ios:hermes`，详见 `README-ios.md`。

## 清单和加载

`manifest.json` 为本示例定义的清单格式。`entryFile` 指定 HBC 入口；`files` 列出除清单自身外各文件的相对路径、大小和 SHA-256。`chunks` 和 `remote` 保留与之前讨论类似的结构，但分块索引为空：当前构建为包含应用 JS 依赖的单主包，没有远程代码分块。

此格式不是小红书加载协议的实现，也不会被 React Native 默认宿主自动识别。用于实际加载时，宿主需要匹配的 Hermes/RN 运行环境和项目使用的原生模块，并自行处理入口加载及资源路径。ZIP 内的图片目录不会因解压而自动成为 Android 的 `R.drawable` 资源。

## 已完成的验证

- ZIP 压缩数据完整性检查通过。
- ZIP 内文件集合、大小和 SHA-256 均与清单一致。
- HBC 文件头验证通过，字节码版本为 99。
- 使用配套 `hermesc -b -dump-bytecode` 成功解析，包含 5,697 个函数。
- 合并后的 source map 格式检查通过，包含 758 个源码条目。

尚未接入 ZIP 加载器或在 Android 设备上验证该 ZIP 的运行。编译产生了 RN 全局对象相关的未声明变量警告，编译成功；运行时仍需由 RN 宿主提供这些能力。

ZIP SHA-256：

```text
5becbf218df103826fbdc2cdbb98f8ef95da44871d92e2306b76761d9154fd22
```
