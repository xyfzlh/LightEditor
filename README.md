# LightEditor · 光线编辑器

Windows 11 x64 照片布光工具，可在照片上移动灯光、调整亮度与硬度，并对比原片和渲染效果。

[下载安装包](https://github.com/xyfzlh/LightEditor/releases/latest/download/LightEditor-1.2.0-R7-x64-Setup.exe) · [版本与校验值](https://github.com/xyfzlh/LightEditor/releases/latest) · [网页版仓库](https://github.com/xyfzlh/LightEditor-Web)

安装包未签名。请先核对发布页的 SHA-256。源码中的 dist 目录包含构建所需的编辑器和运行库，请保留完整目录结构。

## 1.2.0 R7


此分支保留 Windows 窗口、应用图标、独立安装和卸载。与 1.0.0 原生版使用不同的目录与快捷方式。无需先卸载 1.0.0。请从“光线编辑器 R7”启动。

## 1.2.0 界面更新

退出旧版后运行安装包，会更新 1.1.0 的安装目录和快捷方式。保留同一份 WebView2 用户配置。此版本参考 LightEditor-GPU.html 的桌面布局，左侧为照片，右侧为灯具、布光台、灯位、调整。布光台可拖动、折叠、缩放，工具栏和侧栏可拖动调整。导入多张照片后，使用底部缩略图或左右方向键切换。可在照片上直接拖动光点，也可在灯具面板展开光点平面图。背景曝光默认为 0 EV，识别到人物时可单独调整背景。

保留 1.1.0 的 R7 渲染管线、材质推理和模型。参考网页中的专用织物模式及受光保色算法未移入此界面版本，服装与材质面板保留 R7 原有参数。compare.py 的参考文件应为原版 Hardness R7。

## 实现

Main.cs 通过 WinForms 和 Microsoft Edge WebView2 加载 dist/editor/index.html。该文件从用户提供的 GPU 7 Hardness R7 制作，包含编辑器、模型、WebAssembly、Worker 和渲染代码。Windows 版固定使用桌面布局和预览精度，取消单文件版缺少的 sw.js 注册，添加快捷键。虚拟主机仅映射本地 editor 目录，无需启动 HTTP 服务。1.0.0 的 Rust、Direct3D 11、FreeImage 和 ONNX Runtime 原生管线不参与此版本渲染，RAW 支持、批处理和导出格式以 R7 为准。

运行需要 Windows 11 x64、.NET Framework 4.8 系列和近期的 Microsoft Edge WebView2 Runtime。安装包内含 WebView2 SDK 1.0.2903.40 的托管库、x64 Loader 及许可证，不包含浏览器运行时。缺少运行时时程序提供微软下载入口。程序按当前用户安装，目录为 %LOCALAPPDATA%\Programs\LightEditorR7。卸载保留 %LOCALAPPDATA%\LightEditorR7 下的本地偏好和运行时缓存。

## 操作

拖入照片或按 Ctrl+O 选择照片。新建场景的第一盏灯默认亮度为 0%，提高亮度后再比较光线硬度。空格切换原片与效果，焦点在按钮或输入控件内时由控件处理。Ctrl+Z 撤销，F11 切换全屏。Ctrl+S 打开导出，导入多张照片后 Ctrl+Shift+S 打开批量导出。可选输出文件夹，未选择时使用运行时默认下载目录。

## 重建和验证

在 Windows 11 x64 解压源码，安装 NSIS 3 Unicode，在本目录使用 Windows PowerShell 运行 .\build.ps1。可用 -NSIS 指定 makensis.exe 路径。构建脚本使用系统 .NET Framework 编译器。发布包在 Linux 下用 Mono C# 编译器、windres 和 NSIS 交叉构建，未签名。

compare.py 是可选的导出回归测试。安装 Python、Playwright 和 Chromium 后运行 python compare.py 原版R7.html 测试照片.jpg。它依次设置亮度 120%、硬度 0、50、100，比较两版 PNG 字节，并验证三个档位产生不同输出。环境、图形驱动和模型可用性会影响结果。若人物分割不可用，先确认 WebGL 可用并检查图形驱动。此脚本只验证编辑器内核，Windows 安装、WebView2、DPI 和真实 GPU 需在目标设备上另行验证。
