# RNAwesomeProject iOS Hermes ZIP

使用项目当前源码、`index.js` 入口、Metro 的 `--platform ios --dev false --minify false` 配置生成 JS，再用 Hermes 编译为字节码。此包使用 iOS 平台模块和资源，单独构建生成。

## 产物

- `RNAwesomeProject-ios-hermes-0.0.1.zip`：603,531 字节，约 589.4 KiB。
- `RNAwesomeProject-ios-hermes-0.0.1.map`：合并后的 Metro/Hermes source map，保存在 ZIP 外，供错误定位使用。

ZIP 内共 15 个文件：

```text
business.ios.jsbundle.hbc
manifest.json
assets/node_modules/@react-navigation/elements/lib/module/assets/
    back-icon.png
    back-icon@2x.png
    back-icon@3x.png
    back-icon-mask.png
    clear-icon.png
    clear-icon@2x.png
    clear-icon@3x.png
    close-icon.png
    close-icon@2x.png
    close-icon@3x.png
    search-icon.png
    search-icon@2x.png
    search-icon@3x.png
```

## 版本与重建

- 应用版本：0.0.1；RN 注册组件名：RNAwesomeProject。
- React Native：0.88.1。
- Hermes 编译器：260318099.0.5，与项目 `ios/Podfile.lock` 中的 Hermes 引擎版本一致。
- HBC 字节码版本：99。

在项目根目录执行：

```bash
npm run bundle:ios:hermes
```

打包脚本为 `scripts/build-hermes-zip.cjs`；中间产物保存在 `build/hermes-zip-ios/`。复用已安装的依赖，脚本支持 macOS 和 Linux，需要系统的 `zip`、`unzip` 命令。

## 清单与使用边界

`manifest.json` 使用本示例定义的格式，记录 `platform: "ios"`、字节码入口、版本、资源列表、大小和 SHA-256。当前为包含应用 JS 依赖的单主包，`chunks` 和 `remote.chunks` 为空。该清单不是小红书协议实现，RN 默认宿主也不会自动读取它。

这是供 RN 宿主加载的业务资源 ZIP，包含 HBC 与图片；不是可安装的 IPA。实际加载需要匹配的 iOS RN/Hermes 宿主、项目所用原生模块，以及入口与图片资源路径处理。尚未接入 ZIP 加载器或在模拟器、真机上验证运行。

## 验证结果

- ZIP CRC 完整性检查通过。
- ZIP 内文件集合、大小及 SHA-256 与清单全部匹配。
- HBC 文件头和字节码版本检查通过。
- 配套 Hermes 编译器成功解析生成的 HBC，包含 5,699 个函数。
- 合并后的 source map 包含 765 个源码条目，格式检查通过。
- 之前生成的 Android ZIP 哈希保持不变。

编译产生了 RN 全局对象相关的未声明变量警告，编译成功；运行时需要 RN 宿主提供这些能力。

ZIP SHA-256：

```text
a800753fd13c66e304cb1086997a86fcf878ddfe3ad8097b7e7c6d69ebd7da37
```
