# 公众号名片获取器（Chrome/Edge）

从包含 `<mp-common-profile>` 的公众号页面（草稿、文章页、草稿预览页等）提取名片 HTML，并一键复制到剪贴板。

## 使用方式
1. 打开 Chrome/Edge 的扩展管理页面，启用「开发者模式」。
2. 点击「加载已解压的扩展程序」，选择本项目目录 `wechat-mpcard-extension`。
3. 打开包含公众号名片的页面。
4. 点击浏览器右上角扩展图标，在弹窗中复制名片。

## 多名片页面
- 弹窗会列出所有名片，逐个点击「复制」。
- 若有多张名片，也可以点击「复制全部」。

## 目录结构
- `manifest.json`：扩展配置（Manifest V3）
- `content-script.js`：从页面提取名片
- `popup.html / popup.css / popup.js`：弹窗 UI 与复制逻辑
